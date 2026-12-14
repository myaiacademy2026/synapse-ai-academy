/* ============================================================
   SYNAPSE — AI Academy · Core Engine
   ============================================================ */

/* ---------- Utilities ---------- */
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
function toast(msg, badge) {
  var root = $('#toastRoot');
  var t = document.createElement('div');
  t.className = 'toast' + (badge ? ' badge' : '');
  t.textContent = msg;
  root.appendChild(t);
  setTimeout(function () { t.remove(); }, 3200);
}
/* icon helper — uses the sprite defined in index.html */
function ic(name, cls) { return '<svg class="ico ' + (cls || '') + '"><use href="#i-' + name + '"></use></svg>'; }

/* ---------- State & Supabase auth ---------- */
var SKEY = 'synapse_state_v1';
var SESSION_KEY = 'synapse_supabase_session_v1';
var SUPA_URL = String(window.SYNAPSE_SUPABASE_URL || '').replace(/\/$/, '');
var SUPA_KEY = window.SYNAPSE_SUPABASE_ANON_KEY || '';
var supaSession = null;
var syncTimer = null, supaSyncing = false, stateReady = false;

try { supaSession = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch (e) { supaSession = null; }

function defaultState() {
  return {
    plan:'free', accent:'gold', frame:'none', name:'Explorer', avatar:'👤',
    xp:0, streak:0, completed:{}, badges:[], worldsCompleted:{}
  };
}
function normalizeState(s) {
  var d = defaultState(), k;
  if (!s || typeof s !== 'object') return d;
  for (k in d) if (s[k] === undefined) s[k] = d[k];
  if (!s.completed || typeof s.completed !== 'object') s.completed = {};
  if (!Array.isArray(s.badges)) s.badges = [];
  if (!s.name) s.name = 'Explorer';
  if (!s.avatar) s.avatar = '👤';
  if (!s.plan) s.plan = 'free';
  var THEME_IDS_TMP = ['gold','copper','sage','mauve','ocean','emerald','crimson','amber','slate','violet'];
  if (THEME_IDS_TMP.indexOf(s.accent) < 0) s.accent = 'gold';
  return s;
}
function loadState() {
  try { return JSON.parse(localStorage.getItem(SKEY) || '{}') || {}; } catch (e) { return {}; }
}
var state = normalizeState(loadState());
var THEME_IDS = ['gold','copper','sage','mauve','ocean','emerald','crimson','amber','slate','violet'];

function supaConfigured() { return !!SUPA_URL && !!SUPA_KEY && SUPA_URL.indexOf('YOUR-PROJECT') < 0; }

/* Accounts with full Master access */
var FULL_ACCESS_EMAILS = ['somaraddisr@gmail.com'];
function hasFullAccess() {
  var u = currentUser();
  return !!u && FULL_ACCESS_EMAILS.indexOf(String(u.email || '').toLowerCase()) >= 0;
}
function applyFullAccess() {
  if (!hasFullAccess()) return;
  state.plan = 'master';
  if (state.badges.indexOf('pro') < 0) state.badges.push('pro');
  if (!state.frame || state.frame === 'none') state.frame = 'crown';
}

function currentUser() {
  if (!supaSession || !supaSession.user) return null;
  var u = supaSession.user;
  var meta = u.user_metadata || {};
  return {
    id: u.id,
    email: u.email,
    name: meta.name || (u.email ? u.email.split('@')[0] : 'Explorer'),
    avatar: meta.avatar || '👤',
    plan: state.plan || 'free'
  };
}
function writeSession(s) {
  supaSession = s;
  try { if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s)); else localStorage.removeItem(SESSION_KEY); } catch (e) {}
}
function setSessionFromAuth(d) {
  if (!d || !d.access_token) return;
  writeSession({
    access_token: d.access_token,
    refresh_token: d.refresh_token,
    token_type: d.token_type || 'bearer',
    expires_in: d.expires_in,
    expires_at: Date.now() + (Number(d.expires_in || 3600) * 1000),
    user: d.user || null
  });
}
function supaHeaders(auth) {
  var h = { 'apikey': SUPA_KEY, 'Content-Type': 'application/json' };
  if (auth && supaSession && supaSession.access_token) h.Authorization = 'Bearer ' + supaSession.access_token;
  return h;
}
function supaMessage(d, res) {
  return (d && (d.msg || d.message || d.error_description || d.error)) || ('Request failed (' + res.status + ')');
}
function isSessionError(ex) {
  var m = String((ex && ex.message) || '').toLowerCase();
  return m.indexOf('refresh token') >= 0 || m.indexOf('session') >= 0 ||
         m.indexOf('jwt') >= 0 || m.indexOf('not signed in') >= 0 ||
         m.indexOf('unauthorized') >= 0 || m.indexOf('401') >= 0;
}
function loginErrorHtml(ex, email) {
  var m = String((ex && ex.message) || '').toLowerCase();
  if (m.indexOf('not confirmed') >= 0 || m.indexOf('confirm') >= 0) {
    return 'Your email is not confirmed yet. Check your inbox, or <button type="button" class="inline-btn" id="resendConfirm">resend the email</button>.';
  }
  if (m.indexOf('invalid login') >= 0) {
    return 'Incorrect email or password. If you signed up recently, confirm your email first.';
  }
  return esc((ex && ex.message) || 'Sign in failed.');
}
async function supaRequest(path, options, auth) {
  var opts = options || {};
  opts.headers = Object.assign(supaHeaders(auth), opts.headers || {});
  var res = await fetch(SUPA_URL + path, opts);
  var text = await res.text();
  var data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = { message: text }; }
  if (!res.ok) {
    if (res.status === 401 && auth) { writeSession(null); stateReady = false; }
    throw new Error(supaMessage(data, res));
  }
  return data;
}
async function ensureValidSession() {
  if (!supaSession) throw new Error('Not signed in.');
  if (supaSession.expires_at && Date.now() < supaSession.expires_at - 60000) return;
  if (!supaSession.refresh_token) throw new Error('Session expired. Please sign in again.');
  try {
    var d = await supaRequest('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', body: JSON.stringify({ refresh_token: supaSession.refresh_token })
    }, false);
    setSessionFromAuth(d);
  } catch (ex) {
    writeSession(null);
    stateReady = false;
    throw ex;
  }
}
function scheduleSync() {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(function () { syncProgress().catch(function () {}); }, 700);
}
function saveState() {
  try { localStorage.setItem(SKEY, JSON.stringify(state)); } catch (e) {}
  if (supaSession && supaSession.user && stateReady) scheduleSync();
}
async function syncProgress() {
  if (!supaConfigured() || !supaSession || !supaSession.user || supaSyncing) return;
  supaSyncing = true;
  try {
    await ensureValidSession();
    await supaRequest('/rest/v1/user_progress?on_conflict=user_id', {
      method: 'POST',
      headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ user_id: supaSession.user.id, state: state, updated_at: new Date().toISOString() })
    }, true);
  } finally { supaSyncing = false; }
}
async function loadRemoteProgress() {
  if (!supaSession || !supaSession.user) return;
  await ensureValidSession();
  var rows = await supaRequest('/rest/v1/user_progress?user_id=eq.' + encodeURIComponent(supaSession.user.id) + '&select=state', { method: 'GET' }, true);
  if (rows && rows[0] && rows[0].state) {
    state = normalizeState(rows[0].state);
    try { localStorage.setItem(SKEY, JSON.stringify(state)); } catch (e) {}
  }
  stateReady = true;
}
async function supaSignup(email, password, name) {
  var d = await supaRequest('/auth/v1/signup', {
    method: 'POST',
    body: JSON.stringify({ email: email, password: password, data: { name: name, avatar: '👤', plan: 'free' } })
  }, false);
  if (d && d.session) {
    setSessionFromAuth(d.session);
    state = normalizeState({ plan:'free', name:name, avatar:'👤' });
    await loadRemoteProgress();
    applyFullAccess();
    saveState();
    return { signedIn: true };
  }
  return { signedIn: false, needsConfirmation: true };
}
async function supaLogin(email, password) {
  var d = await supaRequest('/auth/v1/token?grant_type=password', {
    method: 'POST', body: JSON.stringify({ email: email, password: password })
  }, false);
  setSessionFromAuth(d);
  await loadRemoteProgress();
  applyFullAccess();
  saveState();
  return { signedIn: true };
}
async function supaResend(email) {
  return supaRequest('/auth/v1/resend', {
    method: 'POST', body: JSON.stringify({ email: email })
  }, false);
}
async function supaLogout() {
  try { if (supaSession) await supaRequest('/auth/v1/logout', { method: 'POST' }, true); } catch (e) {}
  clearTimeout(syncTimer);
  writeSession(null);
  stateReady = false;
  state = normalizeState({});
}

/* ---------- Legacy curriculum (fallback — extended data lives in curriculum.js) ---------- */
var WORLD_DEFS = [
  { id:'foundations', name:'Foundations of AI', icon:'foundation', color:'#d6a854', tier:'Foundation', badge:'genesis', desc:'What AI is, how it learns, and where you already use it every day.' },
  { id:'math', name:'Mathematics for AI', icon:'math', color:'#c9956b', tier:'Foundation', badge:'mathematician', desc:'The linear algebra, calculus and probability that AI is written in.' },
  { id:'neural-nets', name:'Neural Networks', icon:'neural', color:'#8fae87', tier:'Foundation', badge:'thinker', desc:'Neurons, activations, backpropagation and stable training.' },
  { id:'machine-learning', name:'Machine Learning', icon:'ml', color:'#a488b8', tier:'Foundation', badge:'scholar', desc:'Supervised, unsupervised and ensemble learning from first principles.' },
  { id:'deep-learning', name:'Deep Learning', icon:'deep', color:'#c98a8a', tier:'Intermediate', badge:'coder', desc:'Training loops, loss functions, optimizers and debugging.' },
  { id:'data-engineering', name:'Data Engineering', icon:'data', color:'#b8a06c', tier:'Intermediate', badge:'builder', desc:'Pipelines, feature stores, data quality and reliable datasets.' },
  { id:'computer-vision', name:'Computer Vision', icon:'vision', color:'#7fa89a', tier:'Intermediate', badge:'seer', desc:'Convolutions, classic architectures, detection and segmentation.' },
  { id:'nlp', name:'Natural Language', icon:'language', color:'#d4a24c', tier:'Intermediate', badge:'linguist', desc:'Tokens, embeddings, sequence models and language evaluation.' },
  { id:'transformers', name:'Transformers', icon:'transformer', color:'#b891a8', tier:'Advanced', badge:'architect', desc:'Attention, positional encoding and efficient architectures.' },
  { id:'llm', name:'Large Language Models', icon:'llm', color:'#d6a854', tier:'Advanced', badge:'llm', desc:'Pretraining, scaling laws, in-context learning and limitations.' },
  { id:'prompt-eng', name:'Prompt Engineering', icon:'prompt', color:'#7fa89a', tier:'Intermediate', badge:'promptmaster', desc:'Prompt anatomy, few-shot patterns, reasoning and security.' },
  { id:'rag', name:'RAG & Retrieval', icon:'rag', color:'#a89878', tier:'Advanced', badge:'retriever', desc:'Vector search, retrieval pipelines, grounding and evaluation.' },
  { id:'fine-tuning', name:'Fine-Tuning', icon:'tuning', color:'#cc8f5e', tier:'Advanced', badge:'tuner', desc:'LoRA, SFT, RLHF, DPO and safe alignment practices.' },
  { id:'agents', name:'AI Agents & Tools', icon:'agent', color:'#c9956b', tier:'Advanced', badge:'agent', desc:'Reasoning loops, tool calling, memory and multi-agent systems.' },
  { id:'multimodal', name:'Multimodal AI', icon:'multimodal', color:'#b891a8', tier:'Advanced', badge:'polyglot', desc:'Vision-language, audio, video and fused modalities.' },
  { id:'evaluation', name:'Model Evaluation', icon:'evaluation', color:'#a488b8', tier:'Advanced', badge:'critic', desc:'Metrics, benchmarks, human eval and eval-driven development.' },
  { id:'mlops', name:'MLOps & Production', icon:'mlops', color:'#8fae87', tier:'Expert', badge:'operator', desc:'Deployment, CI/CD, monitoring, drift and scaling inference.' },
  { id:'safety', name:'AI Safety & Ethics', icon:'safety', color:'#c98a8a', tier:'Expert', badge:'ethicist', desc:'Bias, privacy, misinformation, robustness and governance.' },
  { id:'frontiers', name:'AI Frontiers', icon:'frontiers', color:'#b89ac0', tier:'Expert', badge:'visionary', desc:'Emerging architectures, reasoning models and embodied AI.' },
  { id:'research', name:'Research & Practice', icon:'research', color:'#d6a854', tier:'Expert', badge:'researcher', desc:'Reading papers, designing experiments and sharing results.' }
];

var LESSON_TITLES = [
  ['What is AI?','AI, ML & Deep Learning','The History of AI','AI All Around You','How AI Systems Are Built'],
  ['Linear Algebra for AI','Calculus & Gradients','Probability & Statistics','Vectors, Norms & Similarity','Optimization Basics'],
  ['Meet the Neuron','Activation Functions','Building Layers','Backpropagation','Initialization & Normalization'],
  ['Supervised Learning','Unsupervised Learning','Classical Algorithms','Ensemble Methods','Validation & Model Selection'],
  ['The Training Loop','Loss Functions','Optimizers','Regularization','Debugging Training'],
  ['Data Pipelines','Feature Engineering','Feature Stores','Data Quality','Labeling & Datasets'],
  ['Image Fundamentals','Convolutional Networks','Classic Architectures','Detection & Segmentation','Vision in Practice'],
  ['Text Preprocessing','Embeddings','Sequence Models','NLP Tasks','Evaluating Language Models'],
  ['Self-Attention','Multi-Head Attention','Positional Encoding','Transformer Architecture','Attention Efficiency'],
  ['Pretraining Objectives','Scaling Laws','In-Context Learning','Hallucinations','Capabilities & Limits'],
  ['Anatomy of a Prompt','Few-Shot Patterns','Chain of Thought','Structured Output','Prompt Security'],
  ['Why Retrieval Matters','Embedding Models','Vector Databases','The RAG Pipeline','Evaluating RAG'],
  ['When to Fine-Tune','Parameter-Efficient Tuning','Supervised Fine-Tuning','RLHF & DPO','Alignment & Safety'],
  ['Agent Fundamentals','Tool Calling','ReAct & Planning','Memory Systems','Multi-Agent Systems'],
  ['Multimodal Foundations','Vision-Language Models','Audio & Speech','Video & Temporal','Multimodal Applications'],
  ['Metrics That Matter','Imbalanced Data','Benchmarks & Contamination','Human & LLM Eval','Eval-Driven Development'],
  ['Deployment Patterns','CI/CD for Models','Monitoring & Drift','Scaling Inference','Cost & Latency'],
  ['Bias & Fairness','Privacy','Misinformation','Robustness','Governance & Regulation'],
  ['Emerging Architectures','Reasoning Models','AI for Science','Embodied AI','The Path to AGI'],
  ['Reading Research Papers','Experiment Design','Reproducibility','Technical Communication','Building a Portfolio']
];

var LESSON_POINTS = [
  [
    ['AI is math, data and code working together','Systems learn patterns from examples, not fixed rules','Narrow AI excels at one task; general AI does not exist yet','Recommendations, vision, speech and assistants are everyday AI'],
    ['AI is the umbrella field; ML is a subset of it','Deep learning uses neural networks with many layers','ML learns from data instead of hand-coded rules','Choose the simplest approach that solves the problem'],
    ['Turing asked if machines can think in 1950','Perceptrons and expert systems drove the early waves','The deep learning era arrived with data, GPUs and backprop','Transformers reshaped the field from 2017 onward'],
    ['Ranking systems decide what you see online','Vision and speech models turn signals into decisions','Rule-based software is not AI unless it learns','Adaptation to new examples is the key signal'],
    ['Frame the problem and define success metrics first','Collect and clean data, then choose a model','Train, evaluate on unseen data, then deploy','Monitor the system because real data changes']
  ],
  [
    ['Vectors represent items; matrices hold batches of them','The dot product measures alignment between vectors','Cosine similarity compares direction, ignoring magnitude','Matrix shapes must line up: (m×n)(n×p) = (m×p)'],
    ['A derivative measures sensitivity to small changes','The gradient points uphill toward steepest increase','Gradient descent steps in the opposite direction','The chain rule makes backpropagation possible'],
    ['Models output probabilities, not certainties','Bayes rule updates beliefs with new evidence','Mean and variance describe center and spread','Cross-entropy punishes confident wrong answers'],
    ['L2 norm is straight-line length; L1 sums absolute values','Cosine similarity is scale-invariant and ideal for text','Nearest-neighbor search powers retrieval and clustering','High dimensions make distance less informative'],
    ['Convex problems have a single global minimum','Deep networks are non-convex with many saddle points','Momentum smooths steps and escapes flat regions','Learning-rate schedules balance speed and stability']
  ],
  [
    ['Inputs are multiplied by learned weights','A bias shifts the activation threshold','An activation function decides whether the neuron fires','Learning means adjusting weights and bias'],
    ['ReLU is cheap and the default for hidden layers','Sigmoid and tanh saturate and can slow learning','Softmax turns logits into class probabilities','Dead ReLUs stop updating; leaky variants help'],
    ['Input, hidden and output layers each play a role','A forward pass computes the prediction','Depth lets the network build abstract features','Parameter count grows with layer width'],
    ['Cache activations during the forward pass','Gradients flow backward via the chain rule','Each layer computes a local derivative','Vanishing gradients shrink signals in deep networks'],
    ['Xavier suits sigmoid; He suits ReLU','Batch normalization stabilizes training','Residual connections give gradients a shortcut','Good initialization prevents exploding signals']
  ],
  [
    ['Features are inputs; labels are correct answers','Regression predicts numbers; classification predicts categories','The goal is generalization to unseen data','Overfitting means memorizing instead of learning'],
    ['Clustering groups similar examples without labels','PCA projects data onto directions of most variance','Dimensionality reduction compresses while preserving structure','Evaluation is harder without ground truth'],
    ['Linear regression fits a straight-line relationship','Logistic regression outputs a probability via sigmoid','Decision trees split on features to maximize purity','kNN classifies by nearby examples'],
    ['Bagging builds trees in parallel to reduce variance','Random forests add random feature subsets','Boosting fits each new model to previous errors','Ensembles often beat any single model'],
    ['Split data into train, validation and test sets','K-fold cross-validation gives a steadier estimate','Leakage silently inflates scores','Tune hyperparameters on validation, never on test']
  ],
  [
    ['A forward pass produces a prediction','Loss measures how wrong the prediction is','A backward pass computes gradients','The optimizer updates weights; repeat in batches'],
    ['MSE suits regression; cross-entropy suits classification','Loss choice defines what wrong means','Huber loss is robust to outliers','The right loss aligns training with your goal'],
    ['SGD moves using one gradient at a time','Momentum accumulates past directions','Adam adapts step size per parameter','Schedules decay the learning rate over time'],
    ['Weight decay discourages large weights','Dropout zeroes activations during training','Early stopping halts when validation stops improving','Augmentation expands the effective dataset'],
    ['Plot loss curves to spot divergence or plateaus','Exploding gradients need clipping','Dead ReLUs stem from large negative biases','Check data and labels before blaming the model']
  ],
  [
    ['ETL and ELT move raw data into usable form','Pipelines must be repeatable and versioned','Schema changes break downstream models','Pipeline failures are a top production cause'],
    ['Encode categories and scale numeric features','Create interactions that carry domain signal','Leakage happens when future info enters features','Document every feature definition'],
    ['One definition shared by training and serving','Point-in-time correctness avoids leakage','Online and offline stores serve different latencies','Reuse cuts duplication and skew'],
    ['Contracts define expected schema and ownership','Validate missing values and ranges early','Monitor distributions for drift','Bad data silently degrades models'],
    ['Annotation quality sets the ceiling','Active learning labels the most useful examples','Dataset cards document scope and limits','Check licensing and consent before training']
  ],
  [
    ['Images are grids of pixels with color channels','Augmentation improves robustness to variation','Normalization stabilizes training','Resolution trades detail against compute'],
    ['Convolution finds local spatial patterns','Padding preserves spatial dimensions','Stride controls output resolution','Pooling summarizes regions and reduces size'],
    ['LeNet proved CNNs for digit recognition','AlexNet and VGG stacked deeper layers','ResNet added skip connections for very deep nets','Transfer learning reuses pretrained features'],
    ['Detection finds objects with bounding boxes','IoU measures overlap between boxes','Two-stage detectors are accurate; single-stage are fast','Segmentation labels pixels, not just boxes'],
    ['Fine-tune pretrained models on your data','Handle lighting, blur and occlusion in training','Watch inference cost on edge devices','Audit errors across subgroups']
  ],
  [
    ['Tokenization splits text into model units','Subword tokens handle rare words','Normalization standardizes case and punctuation','Vocabulary size trades coverage against cost'],
    ['Embeddings map tokens to meaning vectors','Semantic similarity becomes geometric distance','Contextual embeddings change with surrounding words','Static word vectors cannot resolve polysemy'],
    ['RNNs carry state across time steps','LSTMs and GRUs gate information flow','Vanishing gradients limit long sequences','Attention replaced recurrence for long-range links'],
    ['Classification assigns labels to text','NER extracts entities like names and dates','Translation and summarization generate text','Question answering grounds answers in context'],
    ['Perplexity measures next-token uncertainty','BLEU and ROUGE compare n-gram overlap','Human evaluation catches what metrics miss','Task-specific eval beats generic scores']
  ],
  [
    ['Queries, keys and values are learned projections','Attention = softmax(QKᵀ/√d)V','Scaling keeps softmax gradients informative','Each token weighs the relevant context'],
    ['Several attention heads run in parallel','Different heads learn different relationships','Outputs are concatenated and projected','Heads specialize in syntax and coreference'],
    ['Attention alone is permutation invariant','Sinusoidal encodings add absolute position','Learned and rotary encodings are common','Relative position helps long contexts'],
    ['Encoder and decoder stacks contain repeated blocks','Residual paths stabilize deep stacks','Feed-forward layers transform each token','Layer normalization smooths training'],
    ['Self-attention costs O(n²) in sequence length','Sparse and sliding-window attention reduce cost','FlashAttention optimizes memory access','KV caching speeds up generation']
  ],
  [
    ['Next-token prediction drives most LLMs','Masked modeling reconstructs hidden tokens','Training corpora shape knowledge and bias','Data and compute scale with predictable laws'],
    ['Loss improves predictably with more compute','Parameters, data and compute must scale together','Emergent abilities appear at larger scales','Diminishing returns shape budget decisions'],
    ['Zero-shot works from instructions alone','Few-shot examples steer behavior','Example order and wording matter','Prompt sensitivity is a real evaluation risk'],
    ['Confident false outputs come from pattern completion','Grounding in sources reduces fabrication','Calibration measures confidence reliability','Verification and citations build trust'],
    ['Context windows cap usable input length','Knowledge is frozen at training time','Reasoning improves with structured prompts','Retrieval and tools extend static knowledge']
  ],
  [
    ['State a role and a clear task','Specify audience, format, tone and length','Add context and constraints','Iterate based on actual outputs'],
    ['Examples teach the pattern directly','Choose diverse, representative examples','Make the label space explicit','Example order can bias the answer'],
    ['Ask for intermediate reasoning steps','Step-by-step improves multi-step tasks','Self-consistency samples several paths','Showing work enables verification'],
    ['JSON schemas make answers machine-readable','Function calling exposes tools to models','Validate outputs before using them','Constrained decoding enforces format'],
    ['Prompt injection hides instructions in data','Treat external text as data, not commands','Use delimiters and instruction hierarchy','Validate and sandbox tool calls']
  ],
  [
    ['Models cannot access private or recent data','Retrieval grounds answers in trusted sources','It reduces hallucination and adds citations','Freshness becomes a pipeline problem'],
    ['Chunk documents at semantic boundaries','Dense embeddings enable semantic search','Choose a model suited to your domain','Metadata filters narrow the search space'],
    ['Exact search is too slow at scale','ANN indexes trade a little recall for speed','HNSW is a popular graph-based index','Filters and hybrid search improve precision'],
    ['Ingest, chunk, embed and index documents','Retrieve, rerank, augment, then generate','Cite sources so users can verify','Handle no-answer cases explicitly'],
    ['Retrieval recall measures finding the right chunks','Groundedness checks support for claims','Answer relevance judges usefulness','Track latency and cost end to end']
  ],
  [
    ['Prompting is cheapest; RAG adds fresh knowledge','Fine-tuning shapes style, format and behavior','Combine both approaches for best results','Evaluate before committing to training'],
    ['LoRA trains small low-rank updates','Adapters add compact trainable layers','QLoRA fine-tunes quantized base models','Base weights stay frozen and reusable'],
    ['Curate prompt-response demonstration pairs','Consistent formatting matters more than volume','Use a low learning rate to avoid forgetting','Hold out a validation set'],
    ['Human preferences teach what is helpful','A reward model scores candidate answers','PPO optimizes the policy against that reward','DPO learns directly from preferred pairs'],
    ['Alignment targets helpful, harmless, honest behavior','Red teaming surfaces failure modes','Refusal behavior needs careful calibration','Monitor regressions after each update']
  ],
  [
    ['Agents perceive, reason, plan and act','Tools extend what the model can do','Memory preserves context across steps','Stop conditions prevent runaway loops'],
    ['Define clear function schemas','Validate arguments before execution','Return compact, structured results','Handle tool errors gracefully'],
    ['Interleave reasoning with actions','Decompose goals into smaller tasks','Replan when observations change','Track progress against the goal'],
    ['Short-term memory holds the current task','Long-term memory stores reusable facts','Vector memory enables semantic recall','Summarize to control context growth'],
    ['Assign distinct roles to agents','Define communication protocols','Orchestrate with a coordinator','Watch for loops and conflicting goals']
  ],
  [
    ['Different modalities become embeddings','A shared space aligns text and images','Fusion combines signals for decisions','Modality gaps affect transfer'],
    ['CLIP aligns images and text by contrast','Captioning generates descriptions','Visual QA reasons over image and question','Grounding links words to regions'],
    ['ASR converts speech into text','TTS generates speech from text','Spectrograms reveal frequency patterns','Noise and accents remain difficult'],
    ['Sample frames to control cost','Action recognition needs motion cues','Temporal reasoning links events','Long video demands memory strategies'],
    ['Document AI reads layouts and tables','Robotics fuses camera and sensor data','Accessibility tools describe scenes','Evaluate each modality separately']
  ],
  [
    ['Accuracy misleads on imbalanced data','Precision asks if flags were right','Recall asks if real cases were found','F1 balances the two'],
    ['PR-AUC suits rare positive classes','Calibration checks confidence reliability','Cost-sensitive eval reflects real stakes','Threshold choice is a business decision'],
    ['MMLU tests broad knowledge','HumanEval checks code correctness','Training contamination inflates scores','Private eval sets restore trust'],
    ['Pairwise comparison is easier than absolute scoring','LLM judges scale but carry bias','Rubrics make judgments consistent','Calibrate judges against human labels'],
    ['Build eval sets from real user tasks','Run evals on every change','Treat regressions as blockers','Monitor quality in production']
  ],
  [
    ['APIs serve online predictions','Batch scoring handles large volumes','Shadow mode compares before cutover','Canary releases limit blast radius'],
    ['Version code, data and model together','A registry tracks lineage and approvals','Containers make environments reproducible','Always keep a rollback path'],
    ['Data drift shifts input distributions','Concept drift changes the target relationship','Track performance with delayed labels','Alert on anomalies early'],
    ['Batching raises throughput','Quantization shrinks models','Caching avoids repeated work','Autoscaling balances cost and latency'],
    ['GPU time dominates serving cost','Model cascades route easy cases to small models','Prompt caching cuts prefill expense','Profile before optimizing']
  ],
  [
    ['Bias originates in data and design','Group metrics reveal unequal performance','Mitigation happens at data and model stages','Fairness definitions can conflict'],
    ['PII must be scrubbed before training','Differential privacy adds calibrated noise','Federated learning keeps data local','Governance defines access and retention'],
    ['Generative models produce convincing fakes','Detection is an arms race','Provenance and watermarking help trace origin','Verify important claims independently'],
    ['Adversarial inputs exploit weaknesses','Distribution shift breaks assumptions','Stress testing exposes edge cases','Fail safely when uncertain'],
    ['Model cards document use and limits','Audits create accountability','Regulations vary by region and risk','Assign clear human ownership']
  ],
  [
    ['State space models challenge attention','Mixture-of-experts activates sparse subnetworks','Recurrence is returning in new forms','Efficiency drives architecture choice'],
    ['Test-time compute trades latency for accuracy','Search and verification extend reasoning','Process rewards credit good steps','Small models can punch above their weight'],
    ['Protein prediction changed biology','Models accelerate materials discovery','Scientific AI needs physical constraints','Simulation and experiment must align'],
    ['World models predict action consequences','Sim-to-real transfer narrows the gap','Robots need robust perception and control','Safety is physical, not just digital'],
    ['General intelligence remains undefined','Benchmarks capture narrow capabilities','Timelines remain deeply uncertain','Capability and responsibility must advance together']
  ],
  [
    ['Read abstracts, then methods and ablations','Identify the claim and the supporting evidence','Check baselines and evaluation setup','Replication separates hype from progress'],
    ['Start with a falsifiable hypothesis','Compare against strong baselines','Ablate one component at a time','Report uncertainty, not just point estimates'],
    ['Fix seeds and log full configs','Version datasets and code together','Containerize environments','Document failures as carefully as wins'],
    ['Lead with the result, then the method','Use visuals that carry evidence','State limitations honestly','Tailor depth to the audience'],
    ['Ship projects with clear problem statements','Show evaluation, not just demos','Contribute to open source','Write case studies that explain tradeoffs']
  ]
];

var GAME_TYPES = ['quiz','match','quiz','quiz','sort','match','sort','quiz','match','quiz','prompt','sort','match','prompt','quiz','match','sort','quiz','quiz','prompt'];

var WORLDS = [], ALL_LEVELS = [];
var LEVEL_ICONS = ['bulb','book','target','rocket','star','compass','brain','award','shield','flame'];
var GAME_POOL = window.SYNAPSE_GAME_TYPES || ['quiz','match','quiz','sort','prompt'];

function buildLevel(def, li, title, points, defObj) {
  var topic = Array.isArray(points) ? points : ['','',''];
  var core = topic[0] || title;
  var why = topic[1] || 'This idea is central to the topic.';
  var practice = topic[2] || ('Practice ' + title.toLowerCase() + ' on a small example.');
  var principles = defObj && defObj.principles ? defObj.principles : [];
  var p2 = principles.length ? principles[li % principles.length] : ('Understanding ' + title.toLowerCase() + ' helps you make better design decisions.');
  var pts = [core, why, p2, practice];
  return {
    id: def.id + '-l' + (li + 1),
    title: title,
    icon: LEVEL_ICONS[li % LEVEL_ICONS.length],
    xp: 20 + li * 10,
    world: def.id,
    globalIndex: ALL_LEVELS.length,
    points: pts,
    deepDive: [
      { title:'Why it matters', text: why },
      { title:'In practice', text: practice }
    ],
    gameType: GAME_POOL[li % GAME_POOL.length],
    intro: 'In this lesson you will explore ' + title.toLowerCase() + '. ' + why + ' Work through the key concepts, then test your understanding with the challenge below.',
    analogy: [
      'Like learning to ride a bike — practice makes the pattern stick.',
      'Like a recipe: the ingredients are data and the method is the algorithm.',
      'Like a map that gets better with every journey.',
      'Like a muscle that grows stronger with repetition.',
      'Like a craft mastered through deliberate practice.',
      'Like a chess opening: structure creates the possibility for skill.',
      'Like a laboratory experiment: change one thing and observe the result.',
      'Like a judge weighing evidence before a verdict.',
      'Like a compass: it does not choose the destination, but it keeps you oriented.',
      'Like a craftsman’s toolkit: the right tool makes the work possible.'
    ][li % 10]
  };
}

if (window.SYNAPSE_CURRICULUM && window.SYNAPSE_CURRICULUM.length) {
  var EXT = window.SYNAPSE_CURRICULUM;
  for (var wi = 0; wi < EXT.length; wi++) {
    var def = EXT[wi];
    var world = { id:def.id, name:def.name, icon:def.icon, color:def.color, tier:def.tier, desc:def.desc, badge:def.badge, category:def.category || 'AI', plan:def.plan || synPlanForIndex(wi), levels:[] };
    var topics = def.topics || [];
    for (var li = 0; li < topics.length; li++) {
      var level = buildLevel(def, li, topics[li][0], [topics[li][1], topics[li][2], topics[li][3]], def);
      world.levels.push(level);
      ALL_LEVELS.push(level);
    }
    WORLDS.push(world);
  }
} else {
  for (var wi = 0; wi < WORLD_DEFS.length; wi++) {
    var def = WORLD_DEFS[wi];
    var world = { id:def.id, name:def.name, icon:def.icon, color:def.color, tier:def.tier, desc:def.desc, badge:def.badge, category:def.category || 'AI', plan:def.plan || synPlanForIndex(wi), levels:[] };
    for (var li = 0; li < 5; li++) {
      var level = buildLevel(def, li, LESSON_TITLES[wi][li], LESSON_POINTS[wi][li], def);
      world.levels.push(level);
      ALL_LEVELS.push(level);
    }
    WORLDS.push(world);
  }
}

/* ---------- Achievements / ranks ---------- */
var BADGES = window.SYNAPSE_BADGES || [];
var RANKS = [
  { min:0, name:'Newcomer' }, { min:300, name:'Explorer' }, { min:800, name:'Learner' },
  { min:1600, name:'Practitioner' }, { min:3000, name:'Builder' }, { min:5000, name:'Engineer' },
  { min:8000, name:'Architect' }, { min:12000, name:'Scientist' }, { min:18000, name:'Visionary' },
  { min:26000, name:'Fellow' }, { min:36000, name:'Distinguished' }, { min:50000, name:'Legend' }
];
function levelInfo() {
  var xp = state.xp, name = RANKS[0].name, num = 1;
  for (var i = 0; i < RANKS.length; i++) { if (xp >= RANKS[i].min) { name = RANKS[i].name; num = i + 1; } }
  return { name: name, number: num };
}
function completedCount() { var n = 0; for (var k in state.completed) n++; return n; }
function isUnlocked(idx) { return idx === 0 || !!state.completed[ALL_LEVELS[idx - 1].id]; }
function nextLevel() {
  for (var i = 0; i < ALL_LEVELS.length; i++) {
    var lv = ALL_LEVELS[i];
    var w = WORLDS.filter(function (x) { return x.id === lv.world; })[0];
    if (!state.completed[lv.id] && canAccessWorld(w)) return lv;
  }
  return ALL_LEVELS[0];
}
function nextLessonAfter(lv) {
  if (!lv) return nextLevel();
  var wi = WORLDS.findIndex(function (x) { return x.id === lv.world; });
  var w = WORLDS[wi];
  if (w) {
    for (var k = 0; k < w.levels.length; k++) {
      if (w.levels[k].id === lv.id) {
        for (var n = k + 1; n < w.levels.length; n++) {
          if (!state.completed[w.levels[n].id]) return w.levels[n];
        }
        break;
      }
    }
  }
  for (var j = wi + 1; j < WORLDS.length; j++) {
    var nw = WORLDS[j];
    if (!canAccessWorld(nw)) continue;
    for (var m = 0; m < nw.levels.length; m++) {
      if (!state.completed[nw.levels[m].id]) return nw.levels[m];
    }
  }
  return null;
}
function isPro() { return state.plan === 'pro' || state.plan === 'master'; }
function synPlanForIndex(i) { return i < 60 ? 'free' : i < 120 ? 'pro' : 'master'; }
var PLAN_RANK = { free:0, pro:1, master:2 };
var PLAN_NAMES = { free:'Free', pro:'Pro', master:'Master' };
function canAccessPlan(p) { return (PLAN_RANK[p] == null ? 0 : PLAN_RANK[p]) <= (PLAN_RANK[state.plan] == null ? 0 : PLAN_RANK[state.plan]); }
function worldPlan(w) { return w && w.plan ? w.plan : 'free'; }
function canAccessWorld(w) { return canAccessPlan(worldPlan(w)); }
function planChip(p) { return '<span class="plan-chip plan-' + p + '">' + (PLAN_NAMES[p] || 'Free') + '</span>'; }
function showUpgradeModal(p) {
  var name = PLAN_NAMES[p] || 'Pro';
  openModal('<h2>' + name + ' plan required</h2><p>This content is included in the ' + name + ' plan. Upgrade to unlock it, or explore the paths available on your current plan.</p><div class="check-list" style="text-align:left"><div class="check-item"><span class="cm">✓</span>Full ' + name + ' curriculum</div><div class="check-item"><span class="cm">✓</span>Plan-specific badges</div><div class="check-item"><span class="cm">✓</span>Certification paths</div></div><div class="modal-actions"><button class="btn btn-primary" id="upgradeView">View plans</button><button class="btn btn-ghost" id="upgradeClose">Maybe later</button></div>');
  $('#upgradeView').onclick = function () { closeModal(); navigate('pricing'); };
  $('#upgradeClose').onclick = closeModal;
}

/* ---------- Auth ---------- */
function showAuth() {
  $('#authScreen').classList.remove('hidden');
  $('#appScreen').classList.add('hidden');
}
function showApp() {
  applyFullAccess();
  $('#authScreen').classList.add('hidden');
  $('#appScreen').classList.remove('hidden');
  renderHUD(); renderWorldNav(); renderHome();
}
function switchAuthTab(tab) {
  $$('.auth-tab').forEach(function (b) { b.classList.toggle('active', b.dataset.tab === tab); });
  $('#loginForm').classList.toggle('hidden', tab !== 'login');
  $('#signupForm').classList.toggle('hidden', tab !== 'signup');
  $('#authTitle').textContent = tab === 'login' ? 'Welcome back' : 'Start your journey';
  $('#authSub').textContent = tab === 'login' ? 'Sign in to continue your learning journey.' : 'Create a free account to track your progress.';
  $('#loginError').textContent = ''; $('#signupError').textContent = '';
}

/* ---------- Navigation ---------- */
function navigate(view) {
  $$('.view').forEach(function (v) { v.classList.remove('active'); });
  var el = $('#view-' + view); if (el) el.classList.add('active');
  $$('.nav-link').forEach(function (b) { b.classList.toggle('active', b.dataset.nav === view || (view === 'lesson' && b.dataset.nav === 'home')); });
  var labels = { home: 'Overview', profile: 'Profile', achievements: 'Achievements', certs: 'Certifications', pricing: 'Plans', lesson: 'Lesson' };
  $('#crumbCurrent').textContent = labels[view] || view;
  window.scrollTo(0, 0);
  $('#sidebar').classList.remove('open');
  if (view === 'profile') renderProfile();
  if (view === 'achievements') renderAchievements();
  if (view === 'certs') renderCerts();
  if (view === 'pricing') renderPricing();
}

/* ---------- HUD & nav ---------- */
function renderHUD() {
  var u = currentUser();
  var info = levelInfo();
  $('#hudXp').textContent = state.xp;
  $('#hudLevel').textContent = info.number;
  $('#hudStreak').textContent = state.streak;
  $('#topAvatar').textContent = state.avatar;
  $('#sideAvatar').textContent = state.avatar;
  $('#sideName').textContent = state.name;
  $('#sidePlan').textContent = state.plan.charAt(0).toUpperCase() + state.plan.slice(1) + ' plan';
  var nx = nextLevel();
  var nw = WORLDS.filter(function (w) { return w.id === nx.world; })[0];
  $('#continueTitle').textContent = nw.name + ' · ' + nx.title;
  var done = completedCount(), total = ALL_LEVELS.length, pct = Math.round(done / total * 100);
  $('#overallFill').style.width = pct + '%';
  $('#overallPct').textContent = pct + '%';
  $('#heroDone').textContent = done;
  $('#heroTotal').textContent = ALL_LEVELS.length;
  $('#heroWorlds').textContent = WORLDS.length;
}
function renderWorldNav() {
  var h = '';
  WORLDS.forEach(function (w) {
    var done = w.levels.filter(function (l) { return state.completed[l.id]; }).length;
    var ok = canAccessWorld(w);
    h += '<button class="world-nav-item' + (ok ? '' : ' locked') + '" data-world="' + w.id + '"><span class="wn-dot" style="color:' + w.color + ';background:' + w.color + '"></span><span class="wn-name">' + esc(w.name) + '</span><span class="wn-count">' + (ok ? done + '/' + w.levels.length : ic('safety','ico-sm')) + '</span></button>';
  });
  $('#worldNav').innerHTML = h;
  $$('.world-nav-item').forEach(function (b) {
    b.addEventListener('click', function () {
      activeDomain = 'All';
      worldQuery = '';
      var search = $('#worldSearch'); if (search) search.value = '';
      renderHome();
      navigate('home');
      var el = $('#worldGrid').querySelector('[data-wid="' + b.dataset.world + '"]');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

/* ---------- Home ---------- */
var worldQuery = '';
var activeDomain = 'All';
var DOMAINS = window.SYNAPSE_DOMAINS || ['AI','Cloud','Security'];
function domainBarHtml() {
  return '<div class="domain-bar">' + ['All'].concat(DOMAINS).map(function (d) {
    return '<button class="domain-btn' + (activeDomain === d ? ' sel' : '') + '" data-domain="' + d + '">' + d + '</button>';
  }).join('') + '</div>';
}
function wireDomainBar(root) {
  $$('.domain-btn', root).forEach(function (b) {
    b.onclick = function () {
      activeDomain = b.dataset.domain;
      if ($('#view-certs').classList.contains('active')) renderCerts();
      else renderHome();
    };
  });
}
var FEATURED_TRACKS = [
  { icon:'agent', title:'Agentic AI Foundations', sub:'10 lessons · planning, memory, evaluation', world:'agents', color:'#c9956b' },
  { icon:'agent', title:'Agentic AI Tool Use', sub:'10 lessons · APIs, code, security', world:'tool-use', color:'#a488b8' },
  { icon:'award', title:'Agentic AI Practitioner', sub:'Certification path · 8 worlds', cert:'agentic-ai', color:'#d6a854' }
];
function renderTrackStrip() {
  var root = $('#trackStrip');
  if (!root) return;
  root.innerHTML = '<div class="track-label"><span class="pulse-dot"></span> Featured track · Agentic AI</div><div class="track-list">' +
    FEATURED_TRACKS.map(function (t) {
      return '<button class="track-card" data-world="' + (t.world || '') + '" data-cert="' + (t.cert || '') + '" style="--tc:' + t.color + '">' +
        '<span class="track-ico">' + ic(t.icon, 'ico-lg') + '</span><span class="track-copy"><b>' + esc(t.title) + '</b><small>' + esc(t.sub) + '</small></span><span class="track-arrow">→</span></button>';
    }).join('') + '</div>';
  $$('.track-card', root).forEach(function (b) {
    b.onclick = function () {
      if (b.dataset.world) { openWorld(b.dataset.world); return; }
      if (b.dataset.cert) {
        navigate('certs');
        var cb = $('[data-cert="' + b.dataset.cert + '"]');
        if (cb) cb.click();
      }
    };
  });
}
function matchesWorldQuery(w, q) {
  if (!q) return true;
  var hay = (w.name + ' ' + w.desc + ' ' + w.levels.map(function (l) { return l.title; }).join(' ')).toLowerCase();
  return hay.indexOf(q) >= 0;
}
function renderHome() {
  renderTrackStrip();
  var bar = $('#homeDomainBar');
  if (bar) { bar.innerHTML = domainBarHtml(); wireDomainBar(bar); }
  var q = (worldQuery || '').trim().toLowerCase();
  var list = WORLDS.filter(function (w) {
    return (activeDomain === 'All' || w.category === activeDomain) && matchesWorldQuery(w, q);
  });
  var sub = $('#journeySub');
  if (sub) sub.textContent = q ? list.length + ' of ' + WORLDS.length + ' worlds match “' + worldQuery.trim() + '”' : 'Choose a world to begin your journey.';
  var h = '';
  list.forEach(function (w) {
    var done = w.levels.filter(function (l) { return state.completed[l.id]; }).length;
    var pct = Math.round(done / w.levels.length * 100);
    var ok = canAccessWorld(w);
    var plan = worldPlan(w);
    h += '<article class="world-card' + (ok ? '' : ' locked') + '" data-wid="' + w.id + '" style="--wc:' + w.color + '">';
    h += '<div class="wc-top"><div class="wc-icon">' + ic(w.icon, 'ico-lg') + '</div><div class="wc-tags">' + planChip(plan) + '<span class="domain-tag domain-' + (w.category || 'AI').toLowerCase() + '">' + (w.category || 'AI') + '</span><span class="wc-tier">' + w.tier + '</span></div></div>';
    h += '<h3 class="wc-title">' + esc(w.name) + '</h3>';
    h += '<p class="wc-desc">' + esc(w.desc) + '</p>';
    var wLogos = detectLogos(w.name + ' ' + (w.desc || ''), 3);
    if (!wLogos.length) wLogos = [(w.category === 'Cloud' ? 'cloud' : w.category === 'Security' ? 'shield' : 'neural')];
    h += '<div class="wc-logos">' + wLogos.map(logoDot).join('') + '</div>';
    h += '<div class="wc-meta"><span>' + ic('book','ico-sm') + ' ' + w.levels.length + ' lessons</span><span>' + ic('bolt','ico-sm') + ' ' + (100 + w.levels.length * 10) + ' XP</span></div>';
    h += '<div class="wc-progress"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="wc-foot"><span class="wc-status' + (done === w.levels.length ? ' done' : '') + '">' + (ok ? (done === w.levels.length ? '✓ Completed' : done + ' of ' + w.levels.length + ' lessons') : ic('safety','ico-sm') + ' ' + PLAN_NAMES[plan] + ' plan') + '</span><span class="wc-open">' + (ok ? 'Explore →' : 'Upgrade →') + '</span></div>';
    h += '</article>';
  });
  if (!h) h = '<div class="empty-state">' + ic('rag','ico-lg') + '<b>No worlds found</b><span>Try “agentic”, “LLM”, “vision” or “safety”.</span></div>';
  $('#worldGrid').innerHTML = h;
  $$('.world-card').forEach(function (c) {
    c.addEventListener('click', function () { openWorld(c.dataset.wid); });
  });
  renderHUD();
}

function openWorld(wid) {
  var w = WORLDS.filter(function (x) { return x.id === wid; })[0];
  if (!w) return;
  if (!canAccessWorld(w)) { showUpgradeModal(worldPlan(w)); return; }
  var target = w.levels.filter(function (l) { return !state.completed[l.id]; })[0] || w.levels[0];
  openLesson(target.id);
}

/* ---------- Lesson ---------- */
function openLesson(id) {
  var lv = ALL_LEVELS.filter(function (l) { return l.id === id; })[0];
  if (!lv) return;
  var w = WORLDS.filter(function (x) { return x.id === lv.world; })[0];
  if (w && !canAccessWorld(w)) { showUpgradeModal(worldPlan(w)); return; }
  $('#crumbParent').textContent = w.name;
  $('#crumbCurrent').textContent = lv.title;
  var pts = lv.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
  var h = '<div class="lesson-head"><div class="lesson-head-icon">' + ic(lv.icon, 'ico-lg') + '</div><div><h2>' + esc(lv.title) + '</h2><p>' + esc(w.name) + ' · ' + w.tier + ' · +' + lv.xp + ' XP</p></div></div>';
  var headConcepts = detectLogos(lv.title + ' ' + (lv.points || []).join(' ') + ' ' + w.name + ' ' + (w.desc || ''), 4);
  if (headConcepts.length) {
    h += '<div class="concept-strip"><span class="cs-label">Concepts &amp; tools</span>' +
      headConcepts.map(function (k) { return logoChip(k); }).join('') + '</div>';
  }
  h += '<div class="panel"><div class="panel-head">' + ic('play', 'ico-sm') + ' Video lesson <span class="video-quality">HD · narrated · captioned</span></div>';
  h += '<div class="video-player">' +
       '<div class="video-stage" id="videoStage"></div>' +
       '<div class="video-captions" id="videoCaptions"></div>' +
       '<div class="viz-detail" id="vizDetail"><b>Explore</b><span>Click parts of the diagram to learn more.</span></div>' +
       '<div class="scene-dots" id="sceneDots"></div>' +
       '<div class="video-controls">' +
       '<button id="vPlay" title="Play / pause">' + ic('play') + '</button>' +
       '<button id="vPrev" title="Previous scene">' + ic('prev') + '</button>' +
       '<button id="vNext" title="Next scene">' + ic('next') + '</button>' +
       '<div class="video-progress" id="vProgress" title="Seek"><i id="vFill"></i></div>' +
       '<span class="time" id="vTime">0:00 / 0:00</span>' +
       '<button id="vVoice" title="Toggle narration">' + ic('voice') + '</button>' +
       '<button id="vSpeed" class="wide" title="Playback speed">1×</button>' +
       '<button id="vPdf" class="wide pdf" title="Download PDF summary">' + ic('pdf') + '<span>PDF</span></button>' +
       '<button id="vFull" class="wide" title="Fullscreen">' + ic('full') + '</button>' +
       '</div>' +
       '<div class="transcript-panel" id="transcriptPanel">' +
       '<div class="transcript-head"><b>Transcript</b><span><button id="copyTranscript">Copy</button><button id="downloadTranscript">Download PDF</button></span></div>' +
       '<div class="transcript-list" id="transcriptList"></div>' +
       '</div>' +
       '</div></div>';
  h += '<div class="panel"><div class="panel-head">' + ic('book', 'ico-sm') + ' Course notes</div>';
  h += '<p class="lesson-lead">' + esc(lv.intro) + '</p>';
  h += '<ul class="point-list">' + pts + '</ul>';
  h += '<div class="analogy-box"><b>Think of it this way:</b> ' + esc(lv.analogy) + '</div>';
  if (lv.deepDive && lv.deepDive.length) {
    lv.deepDive.forEach(function (d) { h += '<details class="deep"><summary>' + esc(d.title) + '</summary><p>' + esc(d.text) + '</p></details>'; });
  } else {
    h += '<details class="deep"><summary>Deep dive — explore the details</summary><p>' + esc(lv.points[0]) + ' ' + esc(lv.points[1]) + ' These ideas connect directly to how modern AI systems are designed and deployed in practice.</p></details>';
  }
  h += '</div>';
  h += '<div class="tip-bar"><span class="tip-ico">' + ic('bulb', 'ico-sm') + '</span><span><b>Tip:</b> Read the notes carefully, then test yourself with the challenge below.</span></div>';
  h += '<div class="panel"><div class="panel-head">' + ic('target', 'ico-sm') + ' Knowledge check</div><div id="gameMount"></div></div>';
  $('#lessonContent').innerHTML = h;
  navigate('lesson');
  startVideo(lv);
  startGame(lv);
}

/* ---------- Video player ---------- */
var videoTimer = null;
var synthVoices = [];
if ('speechSynthesis' in window) {
  synthVoices = window.speechSynthesis.getVoices() || [];
  window.speechSynthesis.onvoiceschanged = function () { synthVoices = window.speechSynthesis.getVoices() || []; };
}

function pickVoice() {
  var prefer = ['en-US','en-GB','en-AU','en-CA','en'];
  for (var p = 0; p < prefer.length; p++) {
    for (var i = 0; i < synthVoices.length; i++) {
      if (synthVoices[i].lang && synthVoices[i].lang.toLowerCase().indexOf(prefer[p].toLowerCase()) === 0) return synthVoices[i];
    }
  }
  return null;
}

function fmtTime(ms) {
  var s = Math.floor(ms / 1000);
  return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
}

function detectVisualArt(lv, w) {
  var hay = ((w && (w.id + ' ' + w.name + ' ' + (w.category || ''))) || '') + ' ' + lv.title + ' ' + (lv.points || []).join(' ');
  hay = hay.toLowerCase();
  if (/agent|tool.call|react|planning|multi-agent/.test(hay)) return 'agent';
  if (/rag|retriev|vector search|chunk|rerank/.test(hay)) return 'rag';
  if (/attention|transformer|multi-head|positional|q,k|query.*key/.test(hay)) return 'attention';
  if (/token|prompt|context window|llm|language model|in-context|few-shot/.test(hay)) return 'tokens';
  if (/cnn|convol|image|vision|detect|segment|filter/.test(hay)) return 'cnn';
  if (/embedding|vector|cluster|pca|similarit|cosine|nearest/.test(hay)) return 'vectors';
  if (/gradient|loss|learning rate|optimizer|adam|sgd|descent/.test(hay)) return 'chart';
  if (/matrix|eigen|linear algebra|dot product|multiplying/.test(hay)) return 'matrix';
  if (/cipher|cryptograph|encrypt|decrypt|\bhash|tls\b|ssl\b|\brsa\b|\baes\b|key exchange|digital signature/.test(hay)) return 'encrypt';
  if (/dashboard|metric|alert|observab|\bslo\b|\bsla\b|prometheus|grafana|tracing|log analysis|drift/.test(hay)) return 'monitor';
  if (/shell|\bbash\b|command.line|\bcli\b|terminal|powershell|scripting/.test(hay)) return 'shell';
  if (/database|\bsql\b|schema|\btable\b|\bindex|query|nosql|postgres|mysql|redis|mongo/.test(hay)) return 'db';
  if (/knowledge graph|graph db|neo4j|nodes and edges|ontology/.test(hay)) return 'graph';
  if (/reinforce|reward|q-learning|bandit|markov|exploration vs|temporal difference/.test(hay)) return 'rl';
  if (/context window|kv cache|short.term memory|long.term memory|memory window|token budget/.test(hay)) return 'memory';
  if (/pipeline|etl|feature store|workflow|ci\/cd|deployment/.test(hay)) return 'pipeline';
  if (/firewall|threat|vulnerab|penetration|malware|forensic|soc|siem|incident|zero trust|encrypt/.test(hay)) return 'shield';
  if (/load balanc|\bdns\b|\btcp\b|\budp\b|\bvpn\b|subnet|\bcdn\b|\bvpc\b|network (segmentation|topology|traffic|protocol)/.test(hay) ||
      (/packet|latency|bandwidth/.test(hay) && w && w.category === 'Cloud')) return 'network';
  if (/cloud|aws|azure|gcp|kubernetes|docker|terraform|ec2|s3|lambda/.test(hay) || (w && w.category === 'Cloud')) return 'cloud';
  if (/security|iam|identity|access control|compliance|governance/.test(hay) || (w && w.category === 'Security')) return 'shield';
  if (/neural|neuron|backprop|perceptron|activation|layer/.test(hay)) return 'neural';
  return (w && w.category === 'Cloud') ? 'cloud' : (w && w.category === 'Security') ? 'shield' : 'neural';
}

var VIZ_UI = {
  neural:  { slider:['Signal strength',70,'%'], actions:[['pulse','Pulse signal']], hint:'Click a layer to explore it', detail:'Signal flows forward through layers. Click a layer.' },
  attention:{ slider:null, actions:[['focus','Shift focus']], hint:'Click a token to focus attention', detail:'Click a token — watch which connections light up.' },
  cnn:     { slider:['Filter size',50,'%'], actions:[['pulse','Sweep filter']], hint:'Drag the slider to change the filter', detail:'A filter sweeps the image and builds feature maps.' },
  chart:   { slider:['Learning rate',35,'%'], actions:[['pulse','Take a step']], hint:'Drag the learning-rate slider', detail:'Too small crawls, too large overshoots. Find the sweet spot.' },
  vectors: { slider:['Similarity threshold',55,'%'], actions:[['pulse','Find neighbours']], hint:'Drag the threshold slider', detail:'Raise the threshold to keep only the closest matches.' },
  pipeline:{ slider:null, actions:[['pulse','Run pipeline']], hint:'Click a stage to see its job', detail:'Data moves stage by stage. Click a stage.' },
  cloud:   { slider:null, actions:[['pulse','Traffic pulse']], hint:'Click a layer of the stack', detail:'Cloud stacks layers: global edge → region → compute → data.' },
  shield:  { slider:null, actions:[['shield','Toggle shield']], hint:'Toggle the shield to block the threat', detail:'Threats hit the wall. Raise the shield to block them.' },
  agent:   { slider:null, actions:[['step','Step the loop']], hint:'Step through the agent loop', detail:'Agents loop: observe, plan, act, reflect — then repeat.' },
  rag:     { slider:['Relevance threshold',55,'%'], actions:[['pulse','Retrieve']], hint:'Drag the relevance threshold', detail:'Only chunks above the threshold reach the answer.' },
  matrix:  { slider:null, actions:[['pulse','Multiply']], hint:'Watch the result fill in', detail:'Each output cell is a dot product of a row and a column.' },
  tokens:  { slider:['Temperature',40,'%'], actions:[['pulse','Generate']], hint:'Drag the temperature slider', detail:'Low temperature picks the safest token. High explores.' },
  orbit:   { slider:null, actions:[['pulse','Spin']], hint:'Rotate around the core idea', detail:'One core idea, many supporting angles.' },
  book:    { slider:null, actions:[['pulse','Replay']], hint:'Recap the key ideas', detail:'The ideas worth remembering from this lesson.' },
  flow:    { slider:['Signal strength',70,'%'], actions:[['pulse','Send signal']], hint:'Follow the signal', detail:'Input becomes output step by step.' },
  cells:   { slider:['Coverage',60,'%'], actions:[['pulse','Sweep']], hint:'Watch the sweep cover the grid', detail:'Scanning reveals structure piece by piece.' },
  network: { slider:null, actions:[['pulse','Send request']], hint:'Click each hop of the journey', detail:'A request crosses every hop — click one to inspect it.' },
  db:      { slider:null, actions:[['pulse','Run query']], hint:'Click a table', detail:'Tables relate through keys. Click one to inspect it.' },
  shell:   { slider:null, actions:[['pulse','Run next']], hint:'Watch each command print output', detail:'Commands run in order; each one prints a result.' },
  encrypt: { slider:null, actions:[['encrypt','Encrypt']], hint:'Toggle encryption on the payload', detail:'Same data — unreadable without the key.' },
  monitor: { slider:['Alert threshold',60,'%'], actions:[['pulse','Refresh']], hint:'Drag the alert threshold', detail:'Tune alerting: catch every incident, or cut the noise.' },
  graph:   { slider:null, actions:[['pulse','Expand graph']], hint:'Click a node', detail:'Entities link together into a graph of knowledge.' },
  rl:      { slider:null, actions:[['step','Take action']], hint:'Step through the agent loop', detail:'Act, observe the reward, update the policy — repeat.' },
  memory:  { slider:['Context size',60,'%'], actions:[['pulse','Add token']], hint:'Drag the context size', detail:'Only so much fits in the window — the rest falls out.' }
};

function buildStoryboard(lv) {
  var w = WORLDS.filter(function (x) { return x.id === lv.world; })[0];
  var p = lv.points || [];
  var dd = (lv.deepDive && lv.deepDive[0]) || { title:'Deep dive', text:(p[0] || '') + ' ' + (p[1] || '') };
  var main = detectVisualArt(lv, w);
  var secondaryMap = { neural:'chart', attention:'tokens', cnn:'vectors', chart:'matrix', vectors:'rag', pipeline:'neural', cloud:'pipeline', shield:'pipeline', agent:'pipeline', rag:'vectors', matrix:'chart', tokens:'attention', orbit:'flow', book:'neural', flow:'neural', cells:'neural', network:'db', db:'network', shell:'pipeline', encrypt:'shield', monitor:'chart', graph:'rag', rl:'agent', memory:'tokens' };
  var secondary = secondaryMap[main] || 'flow';
  var raw = [
    { kicker:'01 · Introduction', title:lv.title, text:lv.intro, art:main, icon:'✦' },
    { kicker:'02 · Core concept', title:p[0] || 'Core idea', text:(p[1] || '') + ' ' + (p[2] || ''), art:main, icon:'◇' },
    { kicker:'03 · In practice', title:p[2] || 'Applied example', text:(p[3] || '') + ' ' + (lv.analogy || ''), art:secondary, icon:'▦' },
    { kicker:'04 · Deep dive', title:dd.title, text:dd.text, art:'orbit', icon:'◎' },
    { kicker:'05 · Recap', title:'Key takeaways', text:'Remember: ' + p.join('. ') + '.', art:'book', icon:'❯' }
  ];
  var elapsed = 0;
  return raw.map(function (s, idx) {
    var words = (s.text || '').split(/\s+/).length;
    var dur = Math.max(4800, Math.min(14000, words * 360 + 2200));
    var ui = VIZ_UI[s.art] || VIZ_UI.flow;
    var scene = { kicker:s.kicker, title:s.title, text:s.text, art:s.art, icon:s.icon, duration:dur, start:elapsed, index:idx, slider:ui.slider, actions:ui.actions, hint:ui.hint, detail:ui.detail };
    elapsed += dur;
    return scene;
  });
}

function hot(title, desc) {
  return ' data-hot-title="' + esc(title).replace(/"/g, '&quot;') + '" data-hot-desc="' + esc(desc).replace(/"/g, '&quot;') + '"';
}

function videoVisualMarkup(type, lv) {
  var title = (lv && lv.title) || 'Lesson';
  var words = title.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  if (type === 'attention') {
    var toks = words.slice(0, 5);
    if (toks.length < 3 && lv && lv.points && lv.points[0]) toks = lv.points[0].replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 5);
    if (toks.length < 3) toks = ['Input','Context','Query','Key','Output'].slice(0, 5);
    var bw = 74, gap = 10, totalW = toks.length * bw + (toks.length - 1) * gap, x0 = 230 - totalW / 2;
    var s = '<svg viewBox="0 0 460 210">';
    toks.forEach(function (tok, ti) {
      var x = x0 + ti * (bw + gap);
      s += '<path class="varc" data-arc="' + ti + '" d="M' + (x + bw / 2) + ' 92 Q 230 190 ' + (230 + (ti - 2) * 14) + ' 158" fill="none"/>';
    });
    toks.forEach(function (tok, ti) {
      var x = x0 + ti * (bw + gap);
      s += '<g' + hot('Token: ' + tok, 'Attention from "' + tok + '" lights up. Every token can look at every other token — that is the core idea.') + '><rect class="vtok" data-token="' + ti + '" x="' + x + '" y="58" width="' + bw + '" height="34" rx="17"/><text class="vtok-text" x="' + (x + bw / 2) + '" y="79">' + esc(tok.slice(0, 9)) + '</text></g>';
    });
    s += '<circle class="vcore" cx="230" cy="165" r="22"/><text class="vlabel" x="230" y="200">FOCUS</text>';
    s += '<circle class="vdot" r="5"><animateMotion dur="1.6s" repeatCount="indefinite" path="M' + (x0 + bw / 2) + ' 92 Q 230 190 230 158"/></circle></svg>';
    return s;
  }
  if (type === 'cnn') {
    var s2 = '<svg viewBox="0 0 460 210">';
    for (var r = 0; r < 5; r++) for (var c = 0; c < 5; c++) {
      var on = ((r * 5 + c) % 3 === 0);
      s2 += '<rect class="vcell" data-cell x="' + (36 + c * 26) + '" y="' + (38 + r * 26) + '" width="20" height="20" rx="4" style="opacity:' + (on ? .9 : .25) + '"/>';
    }
    s2 += '<path class="vline" data-draw d="M180 110H215"/>';
    s2 += '<g class="vsweepwrap"><rect class="vsweep" data-sweep x="30" y="32" width="56" height="56" rx="8" fill="none"><animateTransform attributeName="transform" type="translate" values="0 0; 96 0; 0 0" dur="2.8s" repeatCount="indefinite"/></rect></g>';
    [0,1,2].forEach(function (m) {
      var mx = 232 + m * 68;
      s2 += '<g data-at="' + (0.4 + m * 0.15).toFixed(2) + '">';
      for (var rr = 0; rr < 3; rr++) for (var cc = 0; cc < 3; cc++) {
        var o = ((rr + cc + m) % 3 === 0) ? .95 : ((rr * cc + m) % 2 ? .45 : .18);
        s2 += '<rect class="vcell" x="' + (mx + cc * 20) + '" y="' + (52 + rr * 20) + '" width="15" height="15" rx="4" style="opacity:' + o + '"/>';
      }
      s2 += '</g>';
    });
    s2 += '<text class="vlabel" x="100" y="192">IMAGE</text><text class="vlabel" x="330" y="192">FEATURE MAPS</text>';
    s2 += '</svg>';
    return s2;
  }
  if (type === 'chart') {
    var steps = [[95,64],[132,94],[172,120],[212,140],[252,154],[292,158],[332,150],[368,142]];
    var sc = '<svg viewBox="0 0 460 210">';
    sc += '<path class="vaxis" d="M60 30V175H420"/><path class="vaxis" d="M60 175H420" opacity=".5"/>';
    sc += '<path class="vline" data-draw d="M75 42C140 78 190 128 250 152C310 168 360 158 405 138"/>';
    steps.forEach(function (pt, si) { sc += '<circle class="vstep" data-step="' + si + '" cx="' + pt[0] + '" cy="' + pt[1] + '" r="7"/>'; });
    sc += '<circle class="vdot" r="6" data-dot/>';
    sc += '<text class="vlabel" x="75" y="198">START</text><text class="vlabel" x="405" y="198">LOW LOSS</text></svg>';
    return sc;
  }
  if (type === 'vectors') {
    var sv = '<svg viewBox="0 0 460 210">';
    var centers = [[110,70],[335,60],[255,150]];
    var seed = 7;
    function rnd() { seed = (seed * 37 + 11) % 1000; return seed / 1000; }
    centers.forEach(function (cen, ci) {
      for (var k = 0; k < 9; k++) {
        var px = cen[0] + (rnd() - .5) * 95, py = cen[1] + (rnd() - .5) * 75;
        var dist = Math.round(Math.hypot(px - 230, py - 105));
        sv += '<circle class="vvec" data-dist="' + dist + '" cx="' + Math.round(px) + '" cy="' + Math.round(py) + '" r="6" data-cls="' + ci + '"/>';
      }
    });
    sv += '<path d="M230 92 L238 105 L252 105 L241 113 L245 127 L230 119 L215 127 L219 113 L208 105 L222 105 Z" class="vstar"/>';
    centers.forEach(function (cen) { sv += '<line class="vlink" data-link x1="230" y1="105" x2="' + cen[0] + '" y2="' + cen[1] + '"/>'; });
    sv += '<text class="vlabel" x="230" y="192">QUERY · NEAREST NEIGHBOURS</text></svg>';
    return sv;
  }
  if (type === 'pipeline') {
    var labels = (lv && lv.world && WORLDS.find(function(x){return x.id===lv.world;})) || null;
    var cat = labels ? (labels.category || 'AI') : 'AI';
    var stages = cat === 'Cloud' ? ['Client','Edge','Gateway','Compute','Data','Monitor'] :
                 cat === 'Security' ? ['Detect','Analyze','Contain','Eradicate','Recover','Learn'] :
                 ['Collect','Clean','Features','Train','Evaluate','Deploy'];
    var sp = '<svg viewBox="0 0 460 210">';
    sp += '<path class="vline" data-draw d="M30 100H430"/>';
    sp += '<circle class="vdot" r="6"><animateMotion dur="2.4s" repeatCount="indefinite" path="M30 100H430"/></circle>';
    stages.forEach(function (st, si) {
      var x = 24 + si * 71;
      sp += '<g data-at="' + (0.12 + si * 0.11).toFixed(2) + '"' + hot(st, 'Stage ' + (si + 1) + ' of 6: ' + st.toLowerCase() + '. Each stage hands a checked result to the next.') + '><rect class="vstage" data-stage="' + si + '" x="' + x + '" y="76" width="62" height="48" rx="9"/><text class="vstage-text" x="' + (x + 31) + '" y="105">' + esc(st) + '</text></g>';
    });
    sp += '<text class="vlabel" x="230" y="165">PIPELINE · CLICK A STAGE</text></svg>';
    return sp;
  }
  if (type === 'cloud') {
    var layers = [['Global edge','CDN · DNS · WAF'],['Region','VPC · routing · zones'],['Compute','VMs · containers · functions'],['Data','Object & DB storage'],['Identity','IAM · roles · keys']];
    var scl = '<svg viewBox="0 0 460 210">';
    layers.forEach(function (L, li2) {
      var y = 22 + li2 * 36, wdt = 280 - li2 * 14, x = 230 - wdt / 2;
      scl += '<g data-at="' + (0.1 + li2 * 0.12).toFixed(2) + '"' + hot(L[0], L[1] + ' — a layer you can scale, secure and replace independently.') + '><rect class="vlayer" data-layer="' + li2 + '" x="' + x + '" y="' + y + '" width="' + wdt + '" height="28" rx="8"/><text class="vlayer-text" x="230" y="' + (y + 18) + '">' + esc(L[0]) + '</text></g>';
    });
    scl += '<circle class="vdot" r="5"><animateMotion dur="1.8s" repeatCount="indefinite" path="M390 180V40"/></circle>';
    scl += '<circle class="vdot" r="5"><animateMotion dur="1.8s" begin="-.9s" repeatCount="indefinite" path="M70 40V180"/></circle></svg>';
    return scl;
  }
  if (type === 'shield') {
    var ssh = '<svg viewBox="0 0 460 210">';
    ssh += '<g data-at="0.06">';
    ssh += '<path class="vthreat" data-draw d="M28 55 C150 55 190 105 300 100"/>';
    ssh += '<path class="vthreat" data-draw d="M28 165 C160 165 200 115 300 112"/>';
    ssh += '</g>';
    ssh += '<g data-at="0.34">';
    for (var br = 0; br < 4; br++) for (var bc = 0; bc < 3; bc++) {
      ssh += '<rect class="vbrick" x="' + (318 + bc * 42) + '" y="' + (36 + br * 42) + '" width="36" height="32" rx="5"/>';
    }
    ssh += '</g>';
    ssh += '<g data-at="0.16"' + hot('Shield', 'The shield layer blocks threats before they reach protected bricks. Toggle it below.') + '><path class="vshieldcore" d="M235 42 L272 56 V102 C272 132 256 152 235 164 C214 152 198 132 198 102 V56 Z"/></g>';
    ssh += '<circle class="vdot" r="6" data-dot/>';
    ssh += '<text class="vlabel" x="235" y="196">PROTECTED CORE</text></svg>';
    return ssh;
  }
  if (type === 'agent') {
    var nodes = [['Observe',230,32],['Plan',382,105],['Act',230,178],['Reflect',78,105]];
    var sag = '<svg viewBox="0 0 460 210">';
    sag += '<g data-ring><circle class="vorbit" cx="230" cy="105" r="82"/></g>';
    sag += nodes.map(function (n, ni) {
      return '<g class="vloopnode' + (ni === 0 ? ' active' : '') + '" data-loop="' + ni + '" data-at="' + (0.1 + ni * 0.16).toFixed(2) + '"' + hot(n[0], 'Agent step ' + (ni + 1) + ': ' + n[0].toLowerCase() + '. The loop repeats until the goal is met or a limit is reached.') + '><circle class="vloopdot" cx="' + n[1] + '" cy="' + n[2] + '" r="24"/><text class="vloop-text" x="' + n[1] + '" y="' + (n[2] + 4) + '">' + n[0] + '</text></g>';
    }).join('');
    sag += '<circle class="vcore" cx="230" cy="105" r="30"/><text class="vlabel" x="230" y="110">AGENT</text>';
    sag += '<text class="vlabel" x="230" y="202">OBSERVE → PLAN → ACT → REFLECT</text></svg>';
    return sag;
  }
  if (type === 'rag') {
    var srg = '<svg viewBox="0 0 460 210">';
    srg += '<g data-at="0.08"' + hot('Query','Your question becomes an embedding and searches the index.') + '><rect class="vcard" x="22" y="82" width="92" height="52" rx="10"/><text class="vcard-text" x="68" y="112">QUERY</text></g>';
    srg += '<path class="vline" data-draw d="M118 108H168"/>';
    [0.92, 0.71, 0.48].forEach(function (rel, ri) {
      var y = 38 + ri * 52;
      srg += '<g data-at="' + (0.3 + ri * 0.13).toFixed(2) + '"' + hot('Chunk ' + (ri + 1), 'Relevance ' + Math.round(rel * 100) + '%. Only chunks above the slider threshold are used.') + '><rect class="vcard vchunk" data-rel="' + rel + '" x="172" y="' + y + '" width="130" height="42" rx="9"/><rect class="vbar" data-bar="' + rel + '" x="182" y="' + (y + 30) + '" height="6" rx="3" width="' + Math.round(rel * 110) + '"/><text class="vcard-small" x="182" y="' + (y + 18) + '">Chunk ' + (ri + 1) + ' · ' + Math.round(rel * 100) + '%</text></g>';
    });
    srg += '<path class="vline" data-draw d="M306 108H336"/>';
    srg += '<g data-at="0.7"' + hot('Answer','The model answers using only the retrieved chunks — and can cite them.') + '><rect class="vcard" x="340" y="72" width="100" height="72" rx="10"/><text class="vcard-text" x="390" y="112">ANSWER</text></g></svg>';
    return srg;
  }
  if (type === 'matrix') {
    var sm = '<svg viewBox="0 0 460 210">';
    function mat(x, y, cols, rows, label) {
      var out = '';
      for (var r2 = 0; r2 < rows; r2++) for (var c2 = 0; c2 < cols; c2++) {
        out += '<rect class="vcell" data-cell x="' + (x + c2 * 26) + '" y="' + (y + r2 * 26) + '" width="21" height="21" rx="5"/>';
      }
      out += '<text class="vlabel" x="' + (x + cols * 13) + '" y="' + (y + rows * 26 + 22) + '">' + label + '</text>';
      return out;
    }
    sm += mat(52, 52, 3, 3, 'A · DATA') + mat(196, 52, 2, 3, 'B · WEIGHTS') + mat(330, 52, 2, 3, 'A × B');
    sm += '<text class="vmat-op" x="165" y="102">×</text><text class="vmat-op" x="302" y="102">=</text>';
    sm += '<path class="vline" data-draw d="M40 175H420"/></svg>';
    return sm;
  }
  if (type === 'tokens') {
    var toks2 = ((lv && lv.points && lv.points[0]) || 'Generate the next token').split(/\s+/).filter(Boolean).slice(0, 8);
    if (toks2.length < 4) toks2 = ['The','model','predicts','the','next','token','here','.'];
    var st2 = '<svg viewBox="0 0 460 210"><g class="vtokens">';
    toks2.forEach(function (t, ti) {
      var x = 30 + (ti % 4) * 108, y = 56 + Math.floor(ti / 4) * 58;
      st2 += '<g data-at="' + (0.08 + ti * 0.08).toFixed(2) + '"' + hot('Token ' + (ti + 1) + ': ' + t, 'Temperature controls how adventurous token selection is.') + '><rect class="vtok" data-token="' + ti + '" x="' + x + '" y="' + y + '" width="96" height="38" rx="10"/><text class="vtok-text" x="' + (x + 48) + '" y="' + (y + 24) + '">' + esc(t.slice(0, 12)) + '</text></g>';
    });
    st2 += '</g><rect class="vcursor" x="30" y="172" width="10" height="22" rx="3"/><text class="vlabel" x="230" y="205">NEXT-TOKEN PREDICTION</text></svg>';
    return st2;
  }
  if (type === 'network') {
    var sN = '<svg viewBox="0 0 460 210">';
    sN += '<path class="vline" data-draw d="M98 105H150M218 105 262 66M218 105 262 144M336 66 380 100M336 144 380 110"/>';
    sN += '<g data-at="0.08"' + hot('Client', 'The browser or mobile app that starts the request.') + '><rect class="vcard" x="26" y="80" width="72" height="50" rx="10"/><text class="vcard-text" x="62" y="110">CLIENT</text></g>';
    sN += '<g data-at="0.24"' + hot('Load balancer', 'Spreads traffic evenly across healthy servers.') + '><rect class="vcard" x="150" y="80" width="68" height="50" rx="10"/><text class="vcard-text" x="184" y="110">BALANCER</text></g>';
    sN += '<g data-at="0.42"' + hot('App server 1', 'A stateless worker that handles the logic.') + '><rect class="vcard" x="262" y="42" width="74" height="44" rx="10"/><text class="vcard-text" x="299" y="70">SERVER 1</text></g>';
    sN += '<g data-at="0.5"' + hot('App server 2', 'A second replica — scale out, not up.') + '><rect class="vcard" x="262" y="124" width="74" height="44" rx="10"/><text class="vcard-text" x="299" y="152">SERVER 2</text></g>';
    sN += '<g data-at="0.66"' + hot('Database', 'Durable storage every server shares.') + '><rect class="vcard" x="380" y="80" width="58" height="50" rx="10"/><text class="vcard-text" x="409" y="110">DB</text></g>';
    sN += '<circle class="vdot" r="6"><animateMotion dur="2.4s" repeatCount="indefinite" path="M62 105H184"/></circle>';
    sN += '<text class="vlabel" x="230" y="197">REQUEST PATH · CLICK A HOP</text></svg>';
    return sN;
  }
  if (type === 'db') {
    var sDb = '<svg viewBox="0 0 460 210">';
    function tbl(x, name, keys, at) {
      var o = '<g data-at="' + at + '"' + hot(name, 'Columns: ' + keys.join(', ') + '. Rows link to other tables by key.') + '>';
      o += '<rect class="vstage" x="' + x + '" y="34" width="120" height="128" rx="10"/>';
      o += '<rect class="vbar" x="' + (x + 10) + '" y="44" width="100" height="22" rx="6" style="opacity:.75"/>';
      o += '<text class="vstage-text" x="' + (x + 60) + '" y="59">' + name + '</text>';
      for (var r = 0; r < 3; r++) {
        o += '<rect class="vcell" data-cell x="' + (x + 10) + '" y="' + (76 + r * 28) + '" width="100" height="20" rx="5"/>';
      }
      return o + '</g>';
    }
    sDb += tbl(20, 'USERS', ['id', 'email', 'role'], '0.12');
    sDb += tbl(170, 'ORDERS', ['id', 'user_id', 'total'], '0.34');
    sDb += tbl(320, 'ITEMS', ['sku', 'order_id', 'qty'], '0.56');
    sDb += '<path class="vlink" data-draw d="M140 104H170M290 104H320"/>';
    sDb += '<text class="vlabel" x="230" y="190">JOIN ON KEYS · CLICK A TABLE</text></svg>';
    return sDb;
  }
  if (type === 'shell') {
    var wSh = (lv && lv.world && WORLDS.filter(function (x) { return x.id === lv.world; })[0]) || null;
    var catSh = wSh ? (wSh.category || 'AI') : 'AI';
    var shLines = catSh === 'Cloud' ? ['$ terraform apply', 'Plan: 12 to add, 3 to change', 'Apply complete!', '$ kubectl scale --replicas=4', 'deployment scaled — 4 pods ready'] :
                  catSh === 'Security' ? ['$ nmap -sV target.local', '22/tcp open ssh · 443 open https', '$ auditctl -l', '48 rules active', 'patch level: current ✓'] :
                  ['$ python train.py --epochs 10', 'epoch 10/10  loss 0.041', '$ synapse evaluate', 'accuracy 96.4% ✓', '$ synapse deploy — live at edge'];
    var sSh = '<svg viewBox="0 0 460 210">';
    sSh += '<g' + hot('Terminal', 'Commands run top to bottom — output follows each one.') + '>';
    sSh += '<rect class="vterm" x="34" y="16" width="392" height="180" rx="12"/>';
    sSh += '<circle cx="56" cy="36" r="5" fill="#ff6b6b" opacity=".85"/><circle cx="74" cy="36" r="5" fill="#ffd166" opacity=".85"/><circle cx="92" cy="36" r="5" fill="#6bcb77" opacity=".85"/>';
    sSh += '</g>';
    shLines.forEach(function (ln, li) {
      var isCmd = ln.charAt(0) === '$';
      sSh += '<g data-at="' + (0.1 + li * 0.15).toFixed(2) + '"><text class="vterm-line' + (isCmd ? ' cmd' : '') + '" x="' + (isCmd ? 54 : 66) + '" y="' + (64 + li * 26) + '">' + esc(ln) + '</text></g>';
    });
    sSh += '<rect class="vcursor" x="54" y="180" width="9" height="15" rx="2"/>';
    sSh += '</svg>';
    return sSh;
  }
  if (type === 'encrypt') {
    var sEn = '<svg viewBox="0 0 460 210">';
    var plainTxt = 'SYNAPSE';
    var cipherTxt = plainTxt.split('').map(function (c) {
      return (c >= 'A' && c <= 'Z') ? String.fromCharCode(((c.charCodeAt(0) - 65 + 13) % 26) + 65) : c;
    }).join('');
    sEn += '<g class="vplain" data-at="0.08"' + hot('Plaintext', 'Readable data — anyone can open it.') + '>';
    for (var pi = 0; pi < 8; pi++) {
      sEn += '<rect class="vtok" x="' + (58 + pi * 44) + '" y="30" width="36" height="34" rx="7"/><text class="vtok-text" x="' + (76 + pi * 44) + '" y="52">' + (plainTxt[pi] || '·') + '</text>';
    }
    sEn += '</g>';
    sEn += '<g data-at="0.3"' + hot('Key', 'The key scrambles readable text into ciphertext.') + '>';
    sEn += '<path class="vline" data-draw d="M230 72v14M230 134v14"/>';
    sEn += '<circle class="vshieldcore" cx="230" cy="104" r="24"/>';
    sEn += '<circle cx="230" cy="99" r="5.5" fill="var(--surface)"/><rect x="227.5" y="103" width="5" height="10" rx="2.5" fill="var(--surface)"/>';
    sEn += '</g>';
    sEn += '<g class="vcipher" data-at="0.58"' + hot('Ciphertext', 'Scrambled output — meaningless without the key.') + '>';
    for (var ci2 = 0; ci2 < 8; ci2++) {
      sEn += '<rect class="vtok" x="' + (58 + ci2 * 44) + '" y="152" width="36" height="34" rx="7"/><text class="vtok-text" x="' + (76 + ci2 * 44) + '" y="174">' + (cipherTxt[ci2] || '·') + '</text>';
    }
    sEn += '</g>';
    sEn += '<text class="vlabel" x="416" y="52">A→N</text><text class="vlabel" x="416" y="174">F→S</text>';
    sEn += '</svg>';
    return sEn;
  }
  if (type === 'monitor') {
    var sMo = '<svg viewBox="0 0 460 210">';
    var kpis = [['LATENCY', '42ms'], ['ERROR RATE', '0.3%'], ['UPTIME', '99.9%']];
    kpis.forEach(function (kp, ki) {
      var x0 = 30 + ki * 140;
      sMo += '<g data-at="' + (0.1 + ki * 0.12).toFixed(2) + '"' + hot(kp[0], 'Live ' + kp[0].toLowerCase() + ': ' + kp[1] + '. Compared against the alert threshold.') + '>' +
        '<rect class="vcard" x="' + x0 + '" y="16" width="126" height="46" rx="9"/>' +
        '<text class="vcard-small" x="' + (x0 + 63) + '" y="34" text-anchor="middle" style="text-anchor:middle">' + kp[0] + '</text>' +
        '<text class="vcard-text" x="' + (x0 + 63) + '" y="52">' + kp[1] + '</text></g>';
    });
    sMo += '<path class="vaxis" d="M42 78V176H432"/>';
    sMo += '<path class="vline" data-draw d="M42 158C90 150 112 122 152 134S222 152 262 112S332 98 372 120S412 132 432 106"/>';
    sMo += '<line class="vthresh" data-thresh x1="42" y1="126" x2="432" y2="126"/>';
    sMo += '<g data-at="0.72"' + hot('Alert rule', 'When the line crosses the threshold, the team gets paged.') + '>' +
      '<rect class="vstage" data-pill x="322" y="84" width="104" height="26" rx="13"/>' +
      '<text class="vstage-text" data-pilltext x="374" y="102">NOMINAL</text></g>';
    sMo += '<text class="vlabel" x="60" y="196">SIGNAL</text><text class="vlabel" x="404" y="196">THRESHOLD</text>';
    sMo += '</svg>';
    return sMo;
  }
  if (type === 'graph') {
    var gn = [[230, 105, 'CORE', 30], [80, 52, 'USER', 25], [386, 48, 'DOC', 25], [66, 158, 'TAG', 25], [230, 184, 'DATE', 24], [398, 160, 'AUTH', 25], [142, 105, 'ORG', 24]];
    var sG = '<svg viewBox="0 0 460 210">';
    gn.slice(1).forEach(function (n) {
      sG += '<path class="vlink" data-draw d="M230 105' + 'L' + n[0] + ' ' + n[1] + '"/>';
    });
    sG += '<path class="vlink" data-draw d="M80 52L142 105M386 48L398 160"/>';
    gn.forEach(function (n, ni) {
      sG += '<g data-at="' + (0.1 + ni * 0.1).toFixed(2) + '"' + hot(n[2], ni === 0 ? 'The central entity everything connects to.' : 'Linked entity — relationships are what make a graph useful.') + ' data-node="' + ni + '">' +
        '<circle class="vloopdot" cx="' + n[0] + '" cy="' + n[1] + '" r="' + n[3] + '"/>' +
        '<text class="vloop-text" x="' + n[0] + '" y="' + (n[1] + 4) + '">' + n[2] + '</text></g>';
    });
    sG += '<text class="vlabel" x="230" y="24">KNOWLEDGE GRAPH · CLICK A NODE</text></svg>';
    return sG;
  }
  if (type === 'rl') {
    var sR = '<svg viewBox="0 0 460 210">';
    sR += '<path class="vline" data-draw d="M164 86C216 58 250 58 296 84"/>';
    sR += '<text class="vlabel" x="230" y="58">ACTION</text>';
    sR += '<path class="vline" data-draw d="M296 128C250 154 216 154 164 126"/>';
    sR += '<text class="vlabel" x="230" y="170">STATE + REWARD</text>';
    sR += '<g data-at="0.1" data-rl="0"' + hot('Agent', 'Chooses an action from its current policy.') + '><rect class="vcard" x="40" y="76" width="120" height="60" rx="12"/><text class="vcard-text" x="100" y="111">AGENT</text></g>';
    sR += '<g data-at="0.28" data-rl="2"' + hot('Environment', 'The world the agent acts on — a game, a market, a server.') + '><rect class="vcard" x="300" y="76" width="124" height="60" rx="12"/><text class="vcard-text" x="362" y="111">ENVIRONMENT</text></g>';
    sR += '<g data-at="0.55" data-rl="1"' + hot('Reward', 'A score for what just happened — the signal learning rides on.') + '><path class="vstar" d="M230 86 235 98.1 248.1 99.1 238.1 107.6 241.2 120.4 230 113.5 218.8 120.4 221.9 107.6 211.9 99.1 225 98.1Z"/></g>';
    sR += '<text class="vlabel" x="230" y="197">ACT · OBSERVE · UPDATE</text></svg>';
    return sR;
  }
  if (type === 'memory') {
    var sM = '<svg viewBox="0 0 460 210">';
    sM += '<g data-at="0.08"' + hot('Context window', 'Everything the model can see right now.') + '><rect class="vstage" x="36" y="58" width="388" height="78" rx="12"/><text class="vlabel" x="230" y="48">CONTEXT WINDOW</text></g>';
    for (var mi = 0; mi < 16; mi++) {
      sM += '<rect class="vtok" data-mem="' + mi + '" x="' + (48 + mi * 23.5) + '" y="74" width="19" height="46" rx="5" style="opacity:.14"/>';
    }
    for (var oi = 0; oi < 3; oi++) {
      sM += '<g data-drop="' + oi + '" style="opacity:0"><rect class="vtok" x="' + (436 + oi * 4) + '" y="' + (78 + oi * 16) + '" width="16" height="13" rx="4" style="opacity:.55"/></g>';
    }
    sM += '<text class="vlabel" x="230" y="168">OLD TOKENS FALL OUT AS NEW ONES ARRIVE</text>';
    sM += '<text class="vlabel" x="230" y="196">DRAG THE CONTEXT SIZE</text></svg>';
    return sM;
  }
  if (type === 'flow') {
    return '<svg viewBox="0 0 460 200">' +
      '<path class="vline" data-draw d="M40 100H420"/>' +
      '<circle class="vnode" cx="40" cy="100" r="8"/><circle class="vnode" cx="420" cy="100" r="8"/>' +
      '<circle class="vdot" r="7"><animateMotion dur="1.8s" repeatCount="indefinite" path="M40 100H420"/></circle>' +
      '<text class="vlabel" x="40" y="140">INPUT</text><text class="vlabel" x="420" y="140">OUTPUT</text></svg>';
  }
  if (type === 'cells') {
    var cells2 = '';
    for (var r3 = 0; r3 < 3; r3++) for (var c3 = 0; c3 < 7; c3++) {
      cells2 += '<rect class="vcell" data-cell x="' + (60 + c3 * 49) + '" y="' + (42 + r3 * 46) + '" width="38" height="32" rx="6"/>';
    }
    return '<svg viewBox="0 0 460 200">' + cells2 + '<path class="vline" data-draw d="M40 176H420"/><circle class="vdot" r="6"><animateMotion dur="2.2s" repeatCount="indefinite" path="M40 176H420"/></circle></svg>';
  }
  if (type === 'orbit') {
    return '<svg viewBox="0 0 460 200">' +
      '<g data-ring><circle class="vorbit" cx="230" cy="100" r="70"/><circle class="vorbit" cx="230" cy="100" r="48"/></g>' +
      '<circle class="vcore" cx="230" cy="100" r="26"/><circle class="vdot" cx="230" cy="30" r="7" data-orbitdot/>' +
      '<path class="vline" data-draw d="M230 100L300 60M230 100L300 140M230 100L160 100"/></svg>';
  }
  if (type === 'book') {
    return '<svg viewBox="0 0 460 200">' +
      '<path class="vbook" d="M230 132C198 110 152 104 105 110L105 158C152 152 198 158 230 176Z"/>' +
      '<path class="vbook" d="M230 132C262 110 308 104 355 110L355 158C308 152 262 158 230 176Z"/>' +
      '<path class="vline" data-draw d="M230 96V132"/>' +
      '<g class="vsparks" data-sparks><circle cx="150" cy="78" r="5"/><circle cx="310" cy="78" r="5"/><circle cx="230" cy="56" r="6"/></g></svg>';
  }
  var layers = [[50,[55,105,155]],[190,[45,85,115,160]],[330,[70,130]],[415,[100]]];
  var sn = '<svg viewBox="0 0 460 210">';
  layers.forEach(function (L, li3) {
    sn += '<g data-at="' + (0.08 + li3 * 0.2).toFixed(2) + '"' + hot(['Input layer','Hidden layers','Hidden layers','Output layer'][li3], ['Raw features enter here.','Layers transform patterns into richer features.','Deeper layers build abstract concepts.','The prediction leaves here.'][li3]) + '>' +
      L[1].map(function (y) { return '<circle class="vnode" cx="' + L[0] + '" cy="' + y + '" r="9"/>'; }).join('') + '</g>';
  });
  layers.slice(0, 3).forEach(function (L, li4) {
    L[1].forEach(function (y) {
      layers[li4 + 1][1].forEach(function (y2) {
        if ((y + y2 + li4) % 3 !== 0) sn += '<line class="vedge" data-draw data-at="' + (0.26 + li4 * 0.2).toFixed(2) + '" x1="' + L[0] + '" y1="' + y + '" x2="' + layers[li4 + 1][0] + '" y2="' + y2 + '"/>';
      });
    });
  });
  sn += '<circle class="vdot" r="5"><animateMotion dur="1.7s" repeatCount="indefinite" path="M50 105 C120 80 160 105 230 100 C300 95 350 100 415 100"/></circle>';
  sn += '<circle class="vdot" r="4"><animateMotion dur="2.2s" begin="-.7s" repeatCount="indefinite" path="M50 55 C120 60 170 130 230 135 C300 140 350 115 415 100"/></circle>';
  sn += '<text class="vlabel" x="50" y="195">INPUT</text><text class="vlabel" x="215" y="195">HIDDEN</text><text class="vlabel" x="415" y="195">OUTPUT</text></svg>';
  return sn;
}

function applyVisualProgress(box, scene, p) {
  /* Progressive build: parts of the diagram appear as narration advances */
  var ats = box.querySelectorAll('[data-at]');
  for (var ai = 0; ai < ats.length; ai++) {
    ats[ai].classList.toggle('vis-on', p >= parseFloat(ats[ai].getAttribute('data-at') || '0') * 0.72);
  }
  var draws = box.querySelectorAll('[data-draw]');
  for (var i = 0; i < draws.length; i++) {
    var d = draws[i];
    if (!d.dataset.len && d.getTotalLength) { try { d.dataset.len = d.getTotalLength(); } catch (e) {} }
    var len = Number(d.dataset.len) || 300;
    d.style.strokeDasharray = len;
    d.style.strokeDashoffset = len * (1 - Math.min(1, p * 1.3));
  }
  var dot = box.querySelector('[data-dot]');
  if (dot && draws.length && draws[0].getPointAtLength && draws[0].dataset.len) {
    try {
      var totalLen = Number(draws[0].dataset.len);
      var pt = draws[0].getPointAtLength(totalLen * Math.min(1, p * 1.15));
      dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
    } catch (e) {}
  }
  var ring = box.querySelector('[data-ring]');
  if (ring) ring.setAttribute('transform', 'rotate(' + p * 180 + ' 230 100)');
  var od = box.querySelector('[data-orbitdot]');
  if (od) {
    var a = p * Math.PI * 2;
    od.setAttribute('cx', 230 + Math.cos(a) * 70);
    od.setAttribute('cy', 100 + Math.sin(a) * 70);
  }
  var cells = box.querySelectorAll('[data-cell]');
  for (var c = 0; c < cells.length; c++) {
    var on = (p * cells.length) > c;
    cells[c].style.opacity = on ? (.28 + .72 * ((c % 3) + 1) / 3) : .08;
  }
  var sparks = box.querySelectorAll('[data-sparks] circle');
  for (var s = 0; s < sparks.length; s++) sparks[s].style.opacity = .25 + .75 * Math.abs(Math.sin(p * Math.PI * 2 + s));
  var bars = box.querySelectorAll('[data-bar]');
  for (var b = 0; b < bars.length; b++) {
    var full = Number(bars[b].getAttribute('width')) || 110;
    if (!bars[b].dataset.full) bars[b].dataset.full = full;
    bars[b].setAttribute('width', Math.max(4, Number(bars[b].dataset.full) * Math.min(1, p * 1.4)));
  }
  var vx = parseFloat(box.dataset.vx || '.7');
  var steps = box.querySelectorAll('[data-step]');
  if (steps.length) {
    var showSteps = vx < .33 ? 3 : vx < .66 ? 5 : steps.length;
    for (var si = 0; si < steps.length; si++) steps[si].style.opacity = si < showSteps ? .95 : .12;
  }
  var vecs = box.querySelectorAll('[data-dist]');
  if (vecs.length) {
    var thr = (1 - vx) * 160;
    for (var vi = 0; vi < vecs.length; vi++) vecs[vi].style.opacity = Number(vecs[vi].dataset.dist) <= thr ? .95 : .14;
  }
  var chunks = box.querySelectorAll('[data-rel]');
  if (chunks.length) {
    for (var ci = 0; ci < chunks.length; ci++) chunks[ci].style.opacity = Number(chunks[ci].dataset.rel) >= vx * .75 ? 1 : .18;
  }
  var toks = box.querySelectorAll('.vtok[data-token]');
  if (toks.length && scene.art === 'tokens') {
    var lit = Math.max(1, Math.round(vx * toks.length));
    for (var ti = 0; ti < toks.length; ti++) toks[ti].classList.toggle('on', ti < lit);
  }
  var sweep = box.querySelector('[data-sweep]');
  if (sweep) {
    var sz = 34 + vx * 56;
    sweep.setAttribute('width', sz); sweep.setAttribute('height', sz);
  }
  /* Monitor: threshold line + alert pill follow the slider */
  var thresh = box.querySelector('[data-thresh]');
  if (thresh) {
    var ty = 80 + (1 - vx) * 96;
    thresh.setAttribute('y1', ty); thresh.setAttribute('y2', ty);
    var pill = box.querySelector('[data-pill]'), pt = box.querySelector('[data-pilltext]');
    var isAlert = ty > 130;
    if (pt && pt.textContent !== (isAlert ? 'ALERT' : 'NOMINAL')) {
      pt.textContent = isAlert ? 'ALERT' : 'NOMINAL';
      pt.style.fill = isAlert ? '#ff8a8a' : '';
      if (pill) pill.classList.toggle('alert', isAlert);
    }
  }
  /* Memory: context fill + overflowing tokens falling out */
  var mem = box.querySelectorAll('[data-mem]');
  if (mem.length) {
    var lit = Math.round(vx * mem.length);
    for (var mm = 0; mm < mem.length; mm++) mem[mm].style.opacity = mm < lit ? .95 : .12;
    var drops = box.querySelectorAll('[data-drop]');
    for (var dd = 0; dd < drops.length; dd++) {
      var over = lit < mem.length;
      drops[dd].style.opacity = over ? 1 : 0;
      var fall = over ? 6 + p * (16 + dd * 9) : 0;
      drops[dd].setAttribute('transform', 'translate(' + (fall * 0.9) + ',' + fall + ') rotate(' + (fall * 2.4) + ' 444 ' + (84 + dd * 16) + ')');
    }
  }
}

/* Minimal dependency-free PDF writer */
function pdfSafe(s) {
  return String(s == null ? '' : s)
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[—–]/g, '-')
    .replace(/→/g, '->').replace(/[✓✔]/g, '*').replace(/⊃/g, '>')
    .replace(/[^\x20-\x7E]/g, '');
}
function pdfEsc(s) { return pdfSafe(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); }
function wrapText(text, max) {
  var words = pdfSafe(text).split(/\s+/), lines = [], line = '';
  for (var i = 0; i < words.length; i++) {
    if ((line + ' ' + words[i]).trim().length > max) { if (line) lines.push(line); line = words[i]; }
    else line = (line ? line + ' ' : '') + words[i];
  }
  if (line) lines.push(line);
  return lines;
}
function downloadLessonPDF(lv, scenes, w) {
  var lines = [];
  function add(text, size) { lines.push({ text: text, size: size || 9 }); }
  function blank() { lines.push({ text: '', size: 9 }); }
  add('SYNAPSE  /  LESSON SUMMARY', 15);
  add(lv.title, 13);
  add(w.name + '  |  ' + w.tier + '  |  +' + lv.xp + ' XP  |  ' + new Date().toLocaleDateString(), 9);
  blank();
  add('OVERVIEW', 11);
  wrapText(lv.intro, 94).forEach(function (l) { add(l); });
  blank();
  add('KEY POINTS', 11);
  (lv.points || []).forEach(function (pt, i) { wrapText((i + 1) + '. ' + pt, 92).forEach(function (l) { add(l); }); });
  if (lv.deepDive && lv.deepDive.length) {
    blank();
    add('DEEP DIVE', 11);
    lv.deepDive.forEach(function (d) { add(d.title.toUpperCase(), 9); wrapText(d.text, 92).forEach(function (l) { add(l); }); });
  }
  blank();
  add('FULL TRANSCRIPT', 11);
  (scenes || []).forEach(function (s) {
    add('[' + fmtTime(s.start) + '] ' + s.kicker + ' - ' + pdfSafe(s.title), 9);
    wrapText(s.text, 92).forEach(function (l) { add('   ' + l); });
  });
  blank();
  add('Learn AI through practice.  |  Synapse Academy', 8);

  var perPage = 58, pages = [];
  for (var i = 0; i < lines.length; i += perPage) pages.push(lines.slice(i, i + perPage));
  var objects = [], kids = [];
  for (var pi = 0; pi < pages.length; pi++) {
    var pageNum = 4 + pi * 2, contentNum = pageNum + 1;
    kids.push(pageNum + ' 0 R');
    objects[pageNum] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ' + contentNum + ' 0 R >>';
    var stream = 'BT\n/F1 10 Tf\n48 800 Td\n11 TL\n';
    pages[pi].forEach(function (ln) {
      if (ln.text === '') { stream += 'T*\n'; return; }
      stream += '/F1 ' + ln.size + ' Tf\n(' + pdfEsc(ln.text) + ') Tj\nT*\n';
    });
    stream += 'ET\n';
    objects[contentNum] = '<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream';
  }
  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[2] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + pages.length + ' >>';
  objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';

  var pdf = '%PDF-1.4\n', offsets = [0];
  for (var oi = 1; oi < objects.length; oi++) {
    offsets[oi] = pdf.length;
    pdf += oi + ' 0 obj\n' + objects[oi] + '\nendobj\n';
  }
  var xref = pdf.length;
  pdf += 'xref\n0 ' + objects.length + '\n0000000000 65535 f \n';
  for (var xi = 1; xi < objects.length; xi++) pdf += ('0000000000' + offsets[xi]).slice(-10) + ' 00000 n \n';
  pdf += 'trailer\n<< /Size ' + objects.length + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF';

  var blob = new Blob([pdf], { type: 'application/pdf' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'Synapse-' + lv.id + '-summary.pdf';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

var videoTimer = null;
var videoToken = 0;
var speechDelayTimer = null;

function startVideo(lv) {
  var w = WORLDS.filter(function (x) { return x.id === lv.world; })[0];
  var scenes = buildStoryboard(lv);
  var total = scenes[scenes.length - 1].start + scenes[scenes.length - 1].duration;
  var i = 0, sceneElapsed = 0, playing = true, voiceOn = true, speed = 1;
  var speaking = false, narrationDone = false, utteranceStarted = false, lastTick = Date.now();
  var currentUtterance = null;
  var myToken = ++videoToken;
  var lastWord = -1, wasPlaying = null, loopStep = 0, rlStep = -1;

  var conceptKeys = detectLogos(lv.title + ' ' + (lv.points || []).join(' ') + ' ' + (w ? w.name + ' ' + (w.desc || '') : ''), 3);
  if (!conceptKeys.length) conceptKeys = [(w && w.category === 'Cloud') ? 'cloud' : (w && w.category === 'Security') ? 'shield' : 'neural'];
  var conceptHtml = conceptKeys.map(function (k) {
    return '<span class="cc" title="' + esc(logoLabel(k)) + '">' + logoSvg(k) + '<small>' + esc(logoLabel(k)) + '</small></span>';
  }).join('');
  var stage = $('#videoStage'), captions = $('#videoCaptions');
  var fill = $('#vFill'), timeEl = $('#vTime'), playBtn = $('#vPlay'), voiceBtn = $('#vVoice'), speedBtn = $('#vSpeed');

  /* Segmented scene timeline (chapter dividers + hover preview) */
  var track = $('#vProgress');
  if (track) {
    track.innerHTML = '<i id="vFill"></i>' + scenes.map(function (s, si) {
      var L = (s.start / total * 100).toFixed(2);
      var W = (s.duration / total * 100).toFixed(2);
      return (si ? '<u class="vseg" style="left:' + L + '%"></u>' : '') +
        '<b class="vchap" data-scene="' + si + '" style="left:' + L + '%;width:' + W + '%" title="' + esc(s.title) + '"></b>';
    }).join('') + '<em class="vhover" id="vHover"></em>';
    fill = $('#vFill');
    track.addEventListener('mousemove', function (e) {
      var r = track.getBoundingClientRect();
      var frac = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      var s = scenes[sceneIndexAt(frac * total)];
      var hv = $('#vHover');
      if (hv) {
        hv.textContent = fmtTime(s.start) + ' · ' + s.kicker.replace(/^\d+ · /, '') + ' — ' + s.title;
        hv.style.left = ((e.clientX - r.left) / r.width * 100) + '%';
        hv.classList.add('on');
      }
    });
    track.addEventListener('mouseleave', function () {
      var hv = $('#vHover'); if (hv) hv.classList.remove('on');
    });
  }
  if (w) stage.style.setProperty('--vdom', w.color);
  stage.classList.add('domain-' + ((w && w.category) || 'AI').toLowerCase());

  function valid() { return myToken === videoToken; }
  function sceneIndexAt(ms) {
    for (var s = scenes.length - 1; s >= 0; s--) if (ms >= scenes[s].start) return s;
    return 0;
  }
  function renderDots() {
    var root = $('#sceneDots');
    if (!root) return;
    root.innerHTML = scenes.map(function (s, si) {
      return '<button class="scene-dot' + (si === i ? ' active' : '') + '" data-scene="' + si + '" title="' + esc(s.title) + '"><span>' + (si + 1) + '</span><small>' + esc(s.kicker.replace(/^\d+ · /, '')) + '</small></button>';
    }).join('');
    Array.prototype.forEach.call(root.querySelectorAll('.scene-dot'), function (b) {
      b.onclick = function () { enterScene(parseInt(b.dataset.scene, 10)); };
    });
  }
  function renderTranscript() {
    var root = $('#transcriptList');
    if (!root) return;
    root.innerHTML = scenes.map(function (s, si) {
      return '<button class="transcript-line' + (si === i ? ' active' : '') + '" data-scene="' + si + '">' +
        '<span class="tl-time">' + fmtTime(s.start) + '</span>' +
        '<span class="tl-copy"><b>' + esc(s.kicker.replace(/^\d+ · /, '')) + '</b>' + esc(s.text) + '</span></button>';
    }).join('');
    Array.prototype.forEach.call(root.querySelectorAll('.transcript-line'), function (b) {
      b.onclick = function () { var si = parseInt(b.dataset.scene, 10); seek(scenes[si].start); };
    });
    renderDots();
  }
  function setDetail(title, desc) {
    var d = $('#vizDetail');
    if (d) d.innerHTML = '<b>' + esc(title) + '</b><span>' + esc(desc) + '</span>';
  }
  function wireVizTools(scene) {
    var tools = stage.querySelector('.viz-tools');
    if (!tools) return;
    var slider = tools.querySelector('input[type="range"]');
    if (slider) slider.addEventListener('input', function () {
      var v = Number(slider.value);
      stage.dataset.vx = String(v / 100);
      var out = tools.querySelector('.viz-range-val');
      if (out) out.textContent = slider.dataset.unit === '%' ? v + '%' : v;
      var notes = {
        chart: v < 25 ? 'Very small steps — safe, but slow to converge.' : v < 75 ? 'Balanced steps — steady progress downhill.' : 'Large steps — fast, but may overshoot the valley.',
        tokens: v < 30 ? 'Low temperature: picks the most likely token every time.' : v < 75 ? 'Moderate temperature: some variety, mostly safe.' : 'High temperature: creative, unpredictable tokens.',
        vectors: v < 35 ? 'Loose matches included — broader, noisier results.' : 'Balanced threshold — good matches only.',
        rag: v < 35 ? 'More chunks included — richer context, more noise.' : 'Strict threshold — only strong evidence reaches the answer.',
        cnn: 'Filter size ' + (v < 34 ? '3×3 — fine details.' : v < 67 ? '5×5 — balanced patterns.' : '7×7 — broad shapes.'),
        monitor: v < 35 ? 'Loose threshold — nearly everything pages the team.' : v < 70 ? 'Balanced — real incidents still alert.' : 'Strict — only major spikes trigger an alert.',
        memory: v < 35 ? 'Tiny window — older tokens fall out fast.' : v < 70 ? 'Healthy window — key context is retained.' : 'Huge window — everything is kept, but cost grows.'
      };
      setDetail(slider.dataset.label || 'Explore', notes[scene.art] || 'Adjusted. Watch the diagram respond.');
      updateProgress();
    });
    Array.prototype.forEach.call(tools.querySelectorAll('[data-vizact]'), function (b) {
      b.onclick = function () {
        var act = b.dataset.vizact;
        var svg = stage.querySelector('.viz svg');
        if (act === 'pulse') {
          if (svg && svg.setCurrentTime) { try { svg.setCurrentTime(0); } catch (e) {} }
          stage.classList.remove('viz-flash'); void stage.offsetWidth; stage.classList.add('viz-flash');
          setDetail('Signal pulse', 'Watch the pulse travel through the diagram.');
        } else if (act === 'shield') {
          var on = stage.classList.toggle('shield-on');
          setDetail(on ? 'Shield raised' : 'Shield lowered', on ? 'Threats are blocked at the wall.' : 'Threats can now reach the core. Raise the shield.');
        } else if (act === 'encrypt') {
          var encOn = stage.classList.toggle('enc-on');
          setDetail(encOn ? 'Encrypted' : 'Plaintext', encOn ? 'Ciphertext only — the key is required to read it.' : 'Readable data. Encrypt it before it leaves the wire.');
        } else if (act === 'step' && scene.art === 'rl') {
          rlStep = (rlStep + 1) % 3;
          Array.prototype.forEach.call(stage.querySelectorAll('[data-rl]'), function (n) {
            n.classList.toggle('active', Number(n.dataset.rl) === rlStep);
          });
          var rlNames = ['Agent', 'Reward', 'Environment'];
          setDetail(rlNames[rlStep], ['The policy picks an action.', 'The reward scores what just happened.', 'The world responds with a new state.'][rlStep]);
        } else if (act === 'step') {
          loopStep = (loopStep + 1) % 4;
          Array.prototype.forEach.call(stage.querySelectorAll('.vloopnode'), function (n, ni) { n.classList.toggle('active', ni === loopStep); });
          var names = ['Observe','Plan','Act','Reflect'];
          setDetail(names[loopStep], 'Agent step ' + (loopStep + 1) + ' of 4: ' + names[loopStep].toLowerCase() + '.');
        } else if (act === 'focus') {
          var toks = stage.querySelectorAll('.vtok[data-token]');
          var cur = stage.querySelector('.vtok.focused');
          var idx = cur ? (Number(cur.dataset.token) + 1) % Math.max(1, toks.length) : 0;
          focusToken(idx);
        }
        updateProgress();
      };
    });
    Array.prototype.forEach.call(stage.querySelectorAll('[data-hot-title]'), function (el) {
      el.classList.add('hotspot');
      el.addEventListener('click', function () {
        Array.prototype.forEach.call(stage.querySelectorAll('[data-hot-title]'), function (x) { x.classList.remove('active'); });
        el.classList.add('active');
        if (el.dataset.loop !== undefined) loopStep = Number(el.dataset.loop);
        setDetail(el.dataset.hotTitle || 'Explore', el.dataset.hotDesc || '');
        var tok = el.querySelector('.vtok');
        if (tok) focusToken(Number(tok.dataset.token));
      });
    });
  }
  function focusToken(idx) {
    Array.prototype.forEach.call(stage.querySelectorAll('.vtok'), function (t, ti) { t.classList.toggle('focused', ti === idx); });
    Array.prototype.forEach.call(stage.querySelectorAll('.varc'), function (a, ai) {
      a.style.opacity = ai === idx ? '.95' : '.12';
      a.style.strokeWidth = ai === idx ? '2.6' : '1.2';
    });
    var toks = stage.querySelectorAll('.vtok-text');
    if (toks[idx]) setDetail('Focus: ' + toks[idx].textContent, 'Attention weights favour this token right now. Click another token to shift focus.');
  }
  function buildStage(scene) {
    var sliderHtml = '';
    if (scene.slider) {
      sliderHtml = '<label class="viz-slider"><span>' + esc(scene.slider[0]) + '</span><input type="range" min="0" max="100" value="' + scene.slider[1] + '" data-label="' + esc(scene.slider[0]) + '" data-unit="' + esc(scene.slider[2] || '') + '" aria-label="' + esc(scene.slider[0]) + '"/><b class="viz-range-val">' + scene.slider[1] + (scene.slider[2] || '') + '</b></label>';
    }
    var actionsHtml = (scene.actions || []).map(function (a) {
      return '<button type="button" data-vizact="' + a[0] + '">' + esc(a[1]) + '</button>';
    }).join('');
    var toolsHtml = (sliderHtml || actionsHtml) ? '<div class="viz-tools">' + sliderHtml + actionsHtml + '<span class="viz-hint">' + esc(scene.hint || '') + '</span></div>' : '';
    stage.dataset.vx = scene.slider ? String(scene.slider[1] / 100) : '.7';
    stage.dataset.sceneIndex = String(i);
    stage.classList.remove('shield-on');
    stage.innerHTML = '<img class="stage-mark" src="logo.svg?v=seal2" alt=""/>' +
      '<div class="scene-top"><span class="scene-kicker">' + esc(scene.kicker) + '</span>' +
      (conceptHtml ? '<span class="scene-concepts">' + conceptHtml + '</span>' : '') +
      '<span class="scene-index">' + (i + 1) + ' / ' + scenes.length + '</span></div>' +
      '<div class="viz viz-enter" id="vizBox">' + videoVisualMarkup(scene.art, lv) + '</div>' +
      '<h3 class="scene-title">' + esc(scene.title) + '</h3>' +
      toolsHtml;
    var capWords = String(scene.text || '').split(/\s+/).filter(Boolean).map(function (word) { return '<span class="cap-word">' + esc(word) + '</span>'; }).join(' ');
    captions.innerHTML = '<span class="cap-dot"></span><span class="cap-text">' + capWords + '</span>';
    lastWord = -1;
    setDetail(scene.kicker.replace(/^\d+ · /, ''), scene.detail || '');
    Array.prototype.forEach.call($('#transcriptList').querySelectorAll('.transcript-line'), function (b, bi) {
      b.classList.toggle('active', bi === i);
    });
    Array.prototype.forEach.call(($('#sceneDots') || { querySelectorAll: function () { return []; } }).querySelectorAll('.scene-dot'), function (b, bi) {
      b.classList.toggle('active', bi === i);
    });
    wireVizTools(scene);
    if (scene.art === 'attention') focusToken(2);
    if (scene.art === 'agent') {
      loopStep = 0;
      Array.prototype.forEach.call(stage.querySelectorAll('.vloopnode'), function (n, ni) { n.classList.toggle('active', ni === 0); });
    }
    if (scene.art === 'rl') {
      rlStep = -1;
      Array.prototype.forEach.call(stage.querySelectorAll('[data-rl]'), function (n) { n.classList.remove('active'); });
    }
    if (scene.art === 'encrypt') stage.classList.remove('enc-on');
  }
  function updateProgress() {
    var scene = scenes[i];
    var p = Math.min(1, sceneElapsed / scene.duration);
    if (speaking && !narrationDone) p = Math.min(p, 0.92);
    if (Number(stage.dataset.sceneIndex) !== i) buildStage(scene);
    applyVisualProgress(stage, scene, p);
    var words = captions.querySelectorAll('.cap-word');
    var wi = Math.min(words.length - 1, Math.floor(p * words.length));
    if (wi !== lastWord) {
      lastWord = wi;
      for (var k = 0; k < words.length; k++) words[k].classList.toggle('on', k <= wi);
    }
    var shown = scene.start + Math.min(sceneElapsed, scene.duration);
    fill.style.width = (shown / total * 100) + '%';
    timeEl.textContent = fmtTime(shown) + ' / ' + fmtTime(total);
    playBtn.innerHTML = playing ? ic('pause') : ic('play');
    voiceBtn.innerHTML = voiceOn ? ic('voice') : ic('mute');
    speedBtn.textContent = speed + '×';
    stage.classList.toggle('is-paused', !playing);
    var svg = stage.querySelector('.viz svg');
    if (svg && wasPlaying !== playing) {
      wasPlaying = playing;
      try { if (playing) svg.unpauseAnimations(); else svg.pauseAnimations(); } catch (e) {}
    }
  }
  function speakCurrent() {
    if (!valid()) return;
    clearTimeout(speechDelayTimer);
    currentUtterance = null;
    speaking = false;
    narrationDone = false;
    utteranceStarted = false;
    if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    if (!voiceOn || !('speechSynthesis' in window)) { narrationDone = true; return; }

    var u = new SpeechSynthesisUtterance(scenes[i].title + '. ' + scenes[i].text);
    var v = pickVoice();
    if (v) u.voice = v;
    u.lang = v ? v.lang : 'en-US';
    u.rate = speed; u.pitch = 1; u.volume = 1;
    currentUtterance = u;
    speaking = true;
    u.onend = function () {
      if (!valid() || currentUtterance !== u) return;
      speaking = false;
      narrationDone = true;
      if (playing) advance();
    };
    u.onerror = function () {
      if (!valid() || currentUtterance !== u) return;
      speaking = false;
      narrationDone = true;
    };
    speechDelayTimer = setTimeout(function () {
      if (!valid() || currentUtterance !== u || !playing || !voiceOn) return;
      try { window.speechSynthesis.speak(u); utteranceStarted = true; }
      catch (e) { speaking = false; narrationDone = true; }
    }, 80);
  }
  function enterScene(next) {
    i = Math.max(0, Math.min(scenes.length - 1, next));
    sceneElapsed = 0;
    lastTick = Date.now();
    buildStage(scenes[i]);
    speakCurrent();
    updateProgress();
  }
  function advance() {
    if (i < scenes.length - 1) { enterScene(i + 1); return; }
    playing = false;
    speaking = false;
    narrationDone = true;
    sceneElapsed = scenes[i].duration;
    if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    updateProgress();
  }
  function seek(ms) {
    ms = Math.max(0, Math.min(total - 1, ms));
    var ni = sceneIndexAt(ms);
    if (ni !== i) {
      enterScene(ni);
      sceneElapsed = Math.max(0, ms - scenes[ni].start);
    } else {
      sceneElapsed = Math.max(0, ms - scenes[ni].start);
      speakCurrent();
    }
    updateProgress();
  }
  function tick() {
    if (!playing) return;
    var now = Date.now();
    var dt = Math.min(500, now - lastTick);
    lastTick = now;
    sceneElapsed += dt * speed;
    lastTick = now;
    var scene = scenes[i];
    if (narrationDone && sceneElapsed >= scene.duration) { advance(); return; }
    if (speaking && !narrationDone && sceneElapsed > scene.duration * 3) { advance(); return; }
    updateProgress();
  }

  clearInterval(videoTimer);
  clearTimeout(speechDelayTimer);
  renderTranscript();
  enterScene(0);
  videoTimer = setInterval(tick, 50);

  playBtn.onclick = function () {
    if (playing) {
      playing = false;
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.pause(); }
        catch (e) { try { window.speechSynthesis.cancel(); } catch (e2) {} speaking = false; }
      }
    } else {
      playing = true;
      lastTick = Date.now();
      if (voiceOn && speaking && utteranceStarted && 'speechSynthesis' in window) {
        try { window.speechSynthesis.resume(); }
        catch (e) { speakCurrent(); }
      } else if (voiceOn) speakCurrent();
    }
    updateProgress();
  };
  $('#vPrev').onclick = function () { enterScene(i - 1); };
  $('#vNext').onclick = function () { enterScene(i + 1); };
  $('#vProgress').onclick = function (e) {
    var r = this.getBoundingClientRect();
    var frac = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    seek(frac * total);
  };
  voiceBtn.onclick = function () {
    voiceOn = !voiceOn;
    if (!voiceOn) {
      if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      speaking = false; narrationDone = true;
    } else speakCurrent();
    updateProgress();
  };
  speedBtn.onclick = function () {
    speed = speed === 1 ? 1.25 : speed === 1.25 ? 1.5 : speed === 1.5 ? 0.85 : 1;
    if (voiceOn) speakCurrent();
    updateProgress();
  };
  var fullBtn = $('#vFull');
  if (fullBtn) fullBtn.onclick = function () {
    var player = $('.video-player');
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (player && player.requestFullscreen) player.requestFullscreen();
    } catch (e) {}
  };
  stage.onmousemove = function (e) {
    var viz = $('#vizBox');
    if (!viz) return;
    var r = stage.getBoundingClientRect();
    var dx = (e.clientX - r.left) / r.width - .5;
    var dy = (e.clientY - r.top) / r.height - .5;
    viz.style.transform = 'translate3d(' + (dx * 10) + 'px,' + (dy * 8) + 'px,0)';
    stage.style.setProperty('--mx', ((dx + .5) * 100) + '%');
    stage.style.setProperty('--my', ((dy + .5) * 100) + '%');
  };
  stage.onmouseleave = function () {
    var viz = $('#vizBox');
    if (viz) viz.style.transform = '';
  };
  function keyHandler(e) {
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!document.querySelector('#view-lesson.active')) return;
    if (e.code === 'Space') { e.preventDefault(); playBtn.click(); }
    else if (e.key === 'ArrowRight') enterScene(i + 1);
    else if (e.key === 'ArrowLeft') enterScene(i - 1);
  }
  if (window.__videoKeyHandler) document.removeEventListener('keydown', window.__videoKeyHandler);
  window.__videoKeyHandler = keyHandler;
  document.addEventListener('keydown', keyHandler);

  $('#vPdf').onclick = function () { downloadLessonPDF(lv, scenes, w); toast('PDF summary downloaded.'); };
  $('#downloadTranscript').onclick = function () { downloadLessonPDF(lv, scenes, w); toast('PDF summary downloaded.'); };
  $('#copyTranscript').onclick = function () {
    var text = scenes.map(function (s) { return '[' + fmtTime(s.start) + '] ' + s.title + '\n' + s.text; }).join('\n\n');
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { toast('Transcript copied.'); });
    else toast('Clipboard unavailable.');
  };
}
function stopVideo() {
  videoToken++;
  clearInterval(videoTimer);
  clearTimeout(speechDelayTimer);
  if (window.__videoKeyHandler) { document.removeEventListener('keydown', window.__videoKeyHandler); window.__videoKeyHandler = null; }
  if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
}

/* ---------- Games ---------- */
function startGame(lv) {
  var mount = $('#gameMount');
  if (lv.gameType === 'quiz') renderQuiz(lv, mount);
  else if (lv.gameType === 'match') renderMatch(lv, mount);
  else if (lv.gameType === 'prompt') renderPrompt(lv, mount);
  else renderQuiz(lv, mount);
}

function renderQuiz(lv, mount) {
  var pool = lv.points;
  var qs = [];
  for (var i = 0; i < 4; i++) {
    var correct = pool[i % pool.length];
    var wrong = [pool[(i + 1) % pool.length], pool[(i + 2) % pool.length], pool[(i + 3) % pool.length]];
    var opts = [correct, wrong[0], wrong[1], wrong[2]];
    // shuffle deterministically
    var order = [(i * 3) % 4, (i * 3 + 1) % 4, (i * 3 + 2) % 4, (i * 3 + 3) % 4];
    var arr = order.map(function (o) { return opts[o]; });
    var ans = order.indexOf(0);
    qs.push({ q: 'Which statement best describes: ' + lv.title.toLowerCase() + '?', opts: arr, ans: ans });
  }
  var idx = 0, correct = 0;
  function draw() {
    var q = qs[idx];
    var h = '<div class="quiz-meta"><span>Question ' + (idx + 1) + ' of ' + qs.length + '</span><span>' + correct + ' correct</span></div>';
    h += '<div class="qbar"><i style="width:' + (idx / qs.length * 100) + '%"></i></div>';
    h += '<div class="question">' + esc(q.q) + '</div><div class="options">';
    q.opts.forEach(function (o, i) { h += '<button class="option" data-i="' + i + '"><span class="ok">' + 'ABCD'[i] + '</span>' + esc(o) + '</button>'; });
    h += '</div>';
    mount.innerHTML = h;
    $$('.option', mount).forEach(function (b) {
      b.onclick = function () {
        var pick = parseInt(this.dataset.i);
        $$('.option', mount).forEach(function (o) { o.disabled = true; });
        if (pick === q.ans) { correct++; this.classList.add('correct'); }
        else { this.classList.add('wrong'); $$('.option', mount)[q.ans].classList.add('correct'); }
        var ex = '<div class="explain"><b>Explanation:</b> ' + esc(q.opts[q.ans]) + '</div><div class="game-next"><button class="btn btn-primary" id="nextQ">' + (idx === qs.length - 1 ? 'Finish →' : 'Next question →') + '</button></div>';
        mount.insertAdjacentHTML('beforeend', ex);
        $('#nextQ').onclick = function () {
          idx++;
          if (idx >= qs.length) finishLesson(lv, correct);
          else draw();
        };
      };
    });
  }
  draw();
}

function renderMatch(lv, mount) {
  var items = lv.points.slice(0, 4);
  var shuffled = items.slice().reverse();
  var h = '<div class="quiz-meta"><span>Match the related ideas</span><span>4 pairs</span></div><div class="match-grid"><div class="match-col" id="matchLeft">';
  items.forEach(function (t, i) { h += '<button class="match-item" data-side="l" data-i="' + i + '">' + esc(t) + '</button>'; });
  h += '</div><div class="match-col" id="matchRight">';
  shuffled.forEach(function (t, i) { h += '<button class="match-item" data-side="r" data-i="' + (3 - i) + '">' + esc(t) + '</button>'; });
  h += '</div></div>';
  mount.innerHTML = h;
  var sel = null, matched = 0;
  $$('.match-item', mount).forEach(function (b) {
    b.onclick = function () {
      if (this.classList.contains('matched')) return;
      if (!sel) { sel = this; this.classList.add('sel'); return; }
      if (sel.dataset.side === this.dataset.side) { sel.classList.remove('sel'); sel = this; this.classList.add('sel'); return; }
      if (sel.dataset.i === this.dataset.i) {
        sel.classList.remove('sel'); sel.classList.add('matched'); this.classList.add('matched');
        matched++; sel = null;
        if (matched === 4) finishLesson(lv, 4);
      } else {
        sel.classList.remove('sel'); sel = null;
        toast('Not quite — try another pair.');
      }
    };
  });
}

function renderPrompt(lv, mount) {
  var h = '<div class="quiz-meta"><span>Write a great prompt</span><span>Practical exercise</span></div>';
  h += '<p class="lesson-lead">' + esc('Scenario: Explain ' + lv.title.toLowerCase() + ' to a curious beginner in a short, friendly paragraph.') + '</p>';
  h += '<textarea class="prompt-box" id="promptBox" placeholder="Write your prompt here..."></textarea>';
  h += '<div class="check-list" id="promptChecks">';
  var checks = [
    { word: 'explain', hint: 'Ask the AI to explain something' },
    { word: 'beginner', hint: 'Mention the audience (a beginner)' },
    { word: 'short', hint: 'Ask for a short response' },
    { word: 'friendly', hint: 'Specify a friendly tone' }
  ];
  checks.forEach(function (c) { h += '<div class="check-item" data-word="' + c.word + '"><span class="cm">○</span>' + esc(c.hint) + '</div>'; });
  h += '</div><div class="game-next"><button class="btn btn-primary" id="checkPrompt">Check prompt →</button></div>';
  mount.innerHTML = h;
  $('#checkPrompt').onclick = function () {
    var txt = $('#promptBox').value.toLowerCase();
    var hits = 0;
    $$('.check-item', mount).forEach(function (c) {
      var ok = txt.indexOf(c.dataset.word) >= 0;
      c.classList.toggle('hit', ok);
      $('.cm', c).textContent = ok ? '✓' : '○';
      if (ok) hits++;
    });
    if (hits === 4) finishLesson(lv, 4);
    else toast(hits + '/4 elements included — refine your prompt.');
  };
}

function showCompletionModal(lv, stars, score, earned, revisit) {
  stopVideo();
  var nx = nextLessonAfter(lv);
  var nextWorld = nx ? WORLDS.filter(function (x) { return x.id === nx.world; })[0] : null;
  var h = '<div class="completion">';
  h += '<div class="completion-icon">' + ic('trophy','ico-lg') + '</div>';
  h += '<h2>' + (revisit ? 'Already completed' : 'Lesson complete!') + '</h2>';
  h += '<p>' + esc(lv.title) + '</p>';
  h += '<div class="stars-big">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</div>';
  if (!revisit) h += '<div class="reward-row"><span class="reward-pill">+ ' + lv.xp + ' XP</span><span class="reward-pill">' + score + '/4 correct</span></div>';
  if (earned && earned.length) h += '<div class="reward-row"><span class="reward-pill badge">🏅 ' + earned.join(' · ') + '</span></div>';
  h += '<div class="completion-next">';
  if (nx) {
    h += '<span class="completion-next-label">Up next</span>';
    h += '<button class="btn btn-primary btn-block" id="cmNext">' + esc(nx.title) + ' →</button>';
    if (nextWorld) h += '<small>' + esc(nextWorld.name) + '</small>';
  } else {
    h += '<span class="completion-next-label">Course complete</span>';
    h += '<button class="btn btn-primary btn-block" id="cmHome">Back to learning path</button>';
  }
  h += '</div>';
  h += '<div class="modal-actions"><button class="btn btn-ghost" id="cmReplay">Replay lesson</button><button class="btn btn-ghost" id="cmPath">Learning path</button></div>';
  h += '</div>';
  openModal(h);
  if ($('#cmNext')) $('#cmNext').onclick = function () { closeModal(); if (nx) openLesson(nx.id); };
  if ($('#cmHome')) $('#cmHome').onclick = function () { closeModal(); renderHome(); navigate('home'); };
  $('#cmPath').onclick = function () { closeModal(); renderHome(); navigate('home'); };
  $('#cmReplay').onclick = function () { closeModal(); openLesson(lv.id); };
}

function finishLesson(lv, score) {
  if (state.completed[lv.id]) { showCompletionModal(lv, 3, 0, [], true); return; }
  var stars = score >= 4 ? 3 : score >= 3 ? 2 : 1;
  state.completed[lv.id] = { stars: stars, xp: lv.xp, accuracy: Math.round(score / 4 * 100) };
  state.xp += lv.xp;
  var earned = [];
  var done = completedCount();
  function worldComplete(wid) {
    var tw = WORLDS.filter(function (x) { return x.id === wid; })[0];
    return !!tw && tw.levels.every(function (l) { return state.completed[l.id]; });
  }
  var currentWorldComplete = worldComplete(lv.world);
  function eligible(b) {
    var r = b.rule || {};
    if (r.type === 'manual') return false;
    if (r.type === 'lesson' || r.type === 'start') return done >= (r.value || 1);
    if (r.type === 'xp') return state.xp >= (r.value || 0);
    if (r.type === 'score') return score >= (r.value || 4);
    if (r.type === 'world') return worldComplete(r.world);
    if (r.type === 'anyWorld') return WORLDS.some(function (x) { return worldComplete(x.id); });
    if (r.type === 'plan') return canAccessPlan(r.value || 'free');
    return false;
  }
  function add(id) {
    var b = BADGES.filter(function (x) { return x.id === id; })[0];
    if (!b || !canAccessPlan(b.plan || 'free') || !eligible(b) || state.badges.indexOf(id) >= 0) return;
    state.badges.push(id);
    earned.push(b.name);
  }
  BADGES.forEach(function (b) { if (b.rule && b.rule.type !== 'manual') add(b.id); });
  saveState(); renderHUD(); renderWorldNav();
  var h = '<div class="result-panel"><div class="res-ico">🎉</div><h2>Lesson complete!</h2><p>You finished <b>' + esc(lv.title) + '</b>.</p>';
  h += '<div class="stars-big">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</div>';
  h += '<div class="reward-row"><span class="reward-pill">+ ' + lv.xp + ' XP</span><span class="reward-pill">' + score + '/4 correct</span></div>';
  if (earned.length) h += '<div class="reward-row"><span class="reward-pill badge">🏅 ' + earned.join(' · ') + '</span></div>';
  h += '<div class="game-next" style="justify-content:center"><button class="btn btn-primary" id="toNext">Continue →</button><button class="btn btn-ghost" id="toHome">Back to path</button></div></div>';
  $('#gameMount').innerHTML = h;
  stopVideo();
  $('#toNext').onclick = function () { var nx = nextLessonAfter(lv); if (nx) openLesson(nx.id); else { renderHome(); navigate('home'); } };
  $('#toHome').onclick = function () { renderHome(); navigate('home'); };
  earned.forEach(function (n) { toast('Badge unlocked: ' + n, true); });
  showCompletionModal(lv, stars, score, earned, false);
}

/* ---------- Profile / Achievements / Pricing ---------- */
function renderProfile() {
  var u = currentUser(), info = levelInfo();
  var done = completedCount(), total = ALL_LEVELS.length;
  var h = '<div class="page-head"><h2>Your profile</h2><p>Track your progress and personalize your experience.</p></div>';
  h += '<div class="profile-hero"><div class="profile-avatar">' + state.avatar + '</div><div><h3>' + esc(state.name) + '</h3><div class="profile-rank">🎖 ' + info.name + ' · Level ' + info.number + '</div><p style="color:var(--muted);font-size:12.5px;margin-top:6px">' + (u ? esc(u.email) : 'Guest learner') + ' · ' + state.plan.charAt(0).toUpperCase() + state.plan.slice(1) + ' plan</p><div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-sm btn-primary" id="editProfile">Edit profile</button><button class="btn btn-sm btn-ghost" id="authAction">' + (u ? 'Sign out' : 'Sign in') + '</button><button class="btn btn-sm btn-ghost" id="certBtn">Certificate</button></div></div></div>';
  h += '<div class="stat-grid"><div class="stat-tile"><div class="n">' + state.xp + '</div><div class="l">Total XP</div></div><div class="stat-tile"><div class="n">' + done + '/' + total + '</div><div class="l">Lessons</div></div><div class="stat-tile"><div class="n">' + state.badges.length + '</div><div class="l">Badges</div></div><div class="stat-tile"><div class="n">' + state.streak + '🔥</div><div class="l">Streak</div></div></div>';
  h += '<div class="panel"><div class="panel-head">' + ic('foundation','ico-sm') + ' Accent color <span id="themeName" style="margin-left:auto;color:var(--muted);font-weight:500;letter-spacing:0;text-transform:none">' + (THEMES[state.accent] || THEMES.gold).name + '</span></div>';
  h += '<div class="theme-grid">';
  THEME_IDS.forEach(function (id) {
    var t = THEMES[id];
    h += '<button class="theme-option' + (state.accent === id ? ' sel' : '') + '" data-accent="' + id + '" title="' + t.name + '"><span class="theme-dot" style="background:' + t.swatch + '"></span><span>' + t.name + '</span></button>';
  });
  h += '</div>';
  h += '<div class="panel-head" style="margin-top:24px">' + ic('star','ico-sm') + ' Profile frame</div><div class="perk-row">';
  var frames = [['none', 'None'], ['silver', 'Silver'], ['gold', 'Gold'], ['crown', 'Crown']];
  frames.forEach(function (f) { var locked = (f[0] === 'silver' || f[0] === 'gold') && !isPro() || (f[0] === 'crown' && state.plan !== 'master'); h += '<button class="frame-opt' + (state.frame === f[0] ? ' sel' : '') + (locked ? ' locked' : '') + '" data-frame="' + f[0] + '">' + f[1] + (locked ? ' ' + ic('safety','ico-sm') : '') + '</button>'; });
  h += '</div></div>';
  $('#profileContent').innerHTML = h;
  $$('.theme-option', $('#profileContent')).forEach(function (b) { b.onclick = function () { state.accent = this.dataset.accent; saveState(); applyAccent(); renderProfile(); }; });
  $$('.frame-opt', $('#profileContent')).forEach(function (b) { b.onclick = function () { if (this.classList.contains('locked')) { toast('Upgrade to unlock this frame.'); return; } state.frame = this.dataset.frame; saveState(); renderProfile(); }; });
  $('#editProfile').onclick = showProfileModal;
  $('#authAction').onclick = function () {
    if (!currentUser()) { showAuth(); return; }
    supaLogout().then(function () { showAuth(); toast('Signed out.'); });
  };
  $('#certBtn').onclick = showCertificate;
}

function renderAchievements() {
  var h = '<div class="page-head"><h2>Achievements</h2><p>Earn badges as you progress through your AI journey.</p></div>';
  h += '<div class="stat-grid" style="grid-template-columns:repeat(3,1fr)"><div class="stat-tile"><div class="n">' + state.badges.length + '/' + BADGES.length + '</div><div class="l">Badges earned</div></div><div class="stat-tile"><div class="n">' + completedCount() + '</div><div class="l">Lessons done</div></div><div class="stat-tile"><div class="n">' + state.xp + '</div><div class="l">Total XP</div></div></div>';
  h += '<div class="badge-grid">';
  BADGES.forEach(function (b) {
    var e = state.badges.indexOf(b.id) >= 0;
    var allowed = canAccessPlan(b.plan || 'free');
    h += '<div class="badge-tile ' + (e ? 'earned' : 'locked') + (allowed ? '' : ' plan-locked') + '"><div class="bi">' + (e ? ic(b.icon) : ic('safety')) + '</div><h4>' + esc(b.name) + '</h4><small>' + esc(b.desc) + '</small><div class="badge-plan">' + planChip(b.plan || 'free') + '</div></div>';
  });
  h += '</div>';
  $('#achievementsContent').innerHTML = h;
}

var PLANS = [
  { id: 'free', name: 'Free', price: '$0', period: '/forever', icon: 'foundation', desc: 'Foundations across AI, Cloud and Security.', features: ['60 worlds · 600 lessons', '42 free badges', '11 certification paths', 'Progress tracking', 'Community access'] },
  { id: 'pro', name: 'Pro', price: '$19', period: '/month', icon: 'award', desc: 'Specialized paths for builders and practitioners.', features: ['Everything in Free', '60 Pro worlds · 600 lessons', '58 Pro badges', '23 certification paths', 'All accent colors & frames'], featured: true },
  { id: 'master', name: 'Master', price: '$39', period: '/month', icon: 'trophy', desc: 'The complete academy for serious experts.', features: ['Everything in Pro', '40 Master worlds · 400 lessons', '60 Master badges', '10 advanced certifications', '1-on-1 mentorship'] }
];
function renderCerts() {
  var certs = (window.SYNAPSE_CERTS || []).filter(function (c) {
    return activeDomain === 'All' || (c.domain || 'AI') === activeDomain;
  });
  var bar = $('#certDomainBar');
  if (bar) { bar.innerHTML = domainBarHtml(); wireDomainBar(bar); }
  var h = '<div class="page-head"><h2>Certification paths</h2><p>Structured routes through the curriculum, aligned to industry certifications.</p></div>';
  h += '<div class="cert-grid">';
  certs.forEach(function (c) {
    var total = 0, done = 0;
    c.worlds.forEach(function (wid) {
      var w = WORLDS.filter(function (x) { return x.id === wid; })[0];
      if (!w) return;
      total += w.levels.length;
      w.levels.forEach(function (l) { if (state.completed[l.id]) done++; });
    });
    var pct = total ? Math.round(done / total * 100) : 0;
    var certOk = canAccessPlan(c.plan || 'free');
    var vKeys = detectLogos(c.code + ' ' + c.name + ' ' + (c.audience || ''), 1);
    if (!vKeys.length) vKeys = [(c.domain === 'Cloud' ? 'cloud' : c.domain === 'Security' ? 'shield' : 'cert')];
    h += '<article class="cert-card' + (certOk ? '' : ' locked') + '" style="--cc:' + c.color + '">';
    h += '<div class="cert-head"><span class="cert-left">' +
      (vKeys.length ? '<span class="cert-vendor" title="' + esc(logoLabel(vKeys[0])) + '">' + logoSvg(vKeys[0]) + '</span>' : '') +
      '<span class="cert-code">' + esc(c.code) + '</span></span><span class="domain-tag domain-' + (c.domain || 'AI').toLowerCase() + '">' + (c.domain || 'AI') + '</span><span class="cert-level">' + planChip(c.plan || 'free') + '</span></div>';
    h += '<h3>' + esc(c.name) + '</h3>';
    h += '<p class="cert-audience">' + esc(c.audience) + '</p>';
    h += '<p class="cert-desc">' + esc(c.desc) + '</p>';
    h += '<div class="cert-meta"><span>' + c.worlds.length + ' worlds</span><span>' + done + '/' + total + ' lessons</span></div>';
    h += '<div class="cert-progress"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="cert-foot"><span>' + pct + '% complete</span><button class="btn btn-sm btn-ghost" data-cert="' + c.id + '">' + (!certOk ? 'Upgrade →' : pct === 100 ? 'Review path →' : 'View path →') + '</button></div>';
    h += '</article>';
  });
  h += '</div>';
  $('#certsContent').innerHTML = h;
  $$('[data-cert]', $('#certsContent')).forEach(function (b) {
    b.onclick = function () {
      var c = certs.filter(function (x) { return x.id === b.dataset.cert; })[0];
      if (!c) return;
      if (!canAccessPlan(c.plan || 'free')) { showUpgradeModal(c.plan || 'free'); return; }
      var wh = '<h2>' + esc(c.code) + ' path</h2><p>' + esc(c.name) + '</p><div class="cert-path-list">';
      c.worlds.forEach(function (wid, i) {
        var w = WORLDS.filter(function (x) { return x.id === wid; })[0];
        if (!w) return;
        var d = w.levels.filter(function (l) { return state.completed[l.id]; }).length;
        wh += '<button class="cert-path-item" data-world="' + wid + '"><span class="cp-num">' + (i + 1) + '</span>' + ic(w.icon, 'ico-sm') + '<span class="cp-name">' + esc(w.name) + '</span><span class="cp-count">' + d + '/' + w.levels.length + '</span></button>';
      });
      wh += '</div><div class="modal-actions"><button class="btn btn-primary" id="certClose">Close</button></div>';
      openModal(wh);
      $$('.cert-path-item').forEach(function (it) {
        it.onclick = function () {
          closeModal();
          activeDomain = 'All';
          worldQuery = '';
          var search = $('#worldSearch'); if (search) search.value = '';
          renderHome();
          navigate('home');
          var el = $('#worldGrid').querySelector('[data-wid="' + it.dataset.world + '"]');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        };
      });
      $('#certClose').onclick = closeModal;
    };
  });
}

function renderPricing() {
  var h = '<div class="page-head"><h2>Choose your plan</h2><p>Start free. Upgrade when you want more.</p></div><div class="plan-grid">';
  PLANS.forEach(function (p) {
    h += '<div class="plan-card' + (p.featured ? ' featured' : '') + '"><div class="plan-icon">' + ic(p.icon, 'ico-lg') + '</div><div class="plan-name">' + p.name + '</div><div class="plan-price">' + p.price + '<small>' + p.period + '</small></div><p class="plan-desc">' + p.desc + '</p><ul class="plan-features">';
    p.features.forEach(function (f) { h += '<li>' + esc(f) + '</li>'; });
    h += '</ul><button class="btn ' + (p.featured ? 'btn-primary' : 'btn-ghost') + ' btn-block" data-plan="' + p.id + '">' + (state.plan === p.id ? 'Current plan' : 'Choose ' + p.name) + '</button></div>';
  });
  h += '</div>';
  $('#pricingContent').innerHTML = h;
  $$('[data-plan]', $('#pricingContent')).forEach(function (b) {
    b.onclick = function () {
      if (!currentUser()) { toast('Create an account or sign in first.'); showAuth(); return; }
      if (hasFullAccess() && b.dataset.plan !== 'master') { toast('This account already has full Master access.'); renderPricing(); return; }
      var p = PLANS.filter(function (x) { return x.id === b.dataset.plan; })[0];
      state.plan = p.id;
      BADGES.forEach(function (b) {
        if (b.rule && b.rule.type === 'plan' && canAccessPlan(b.rule.value) && state.badges.indexOf(b.id) < 0) state.badges.push(b.id);
      });
      saveState(); renderHUD(); renderWorldNav(); renderHome(); renderPricing();
      toast('✓ ' + p.name + ' plan activated!');
    };
  });
}

/* ---------- Modals ---------- */
function openModal(html) {
  $('#modalRoot').innerHTML = '<div class="modal-overlay"><div class="modal">' + html + '</div></div>';
  $('.modal-overlay').onclick = function (e) { if (e.target === this) closeModal(); };
}
function closeModal() { $('#modalRoot').innerHTML = ''; }
function showHowModal() {
  openModal('<h2>How Synapse works</h2><p>Learn AI through a proven cycle of reading, practicing and applying.</p><div class="check-list" style="text-align:left"><div class="check-item"><span class="cm">1</span>Read a short, focused lesson</div><div class="check-item"><span class="cm">2</span>Watch the visual explanation</div><div class="check-item"><span class="cm">3</span>Test yourself with a challenge</div><div class="check-item"><span class="cm">4</span>Earn XP, badges and rank up</div><div class="check-item"><span class="cm">5</span>Unlock the next lesson and worlds</div></div><div class="modal-actions"><button class="btn btn-primary" id="howOk">Let\'s go →</button></div>');
  $('#howOk').onclick = closeModal;
}
function showProfileModal() {
  var emojis = ['🧑‍🚀','🦊','🐼','🤖','🦁','🐙','👾','🐸','👤','🧠','🚀','💡'];
  var h = '<h2>Edit profile</h2><p>Choose your display name and avatar.</p><input id="nameInput" maxlength="18" value="' + esc(state.name) + '" /><div class="avatar-picker">';
  emojis.forEach(function (e) { h += '<div class="avatar-opt' + (state.avatar === e ? ' sel' : '') + '" data-av="' + e + '">' + e + '</div>'; });
  h += '</div><div class="modal-actions"><button class="btn btn-primary" id="saveProfile">Save changes</button><button class="btn btn-ghost" id="cancelProfile">Cancel</button></div>';
  openModal(h);
  var av = state.avatar;
  $$('.avatar-opt').forEach(function (b) { b.onclick = function () { av = b.dataset.av; $$('.avatar-opt').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); }; });
  $('#cancelProfile').onclick = closeModal;
  $('#saveProfile').onclick = function () { state.name = $('#nameInput').value.trim() || 'Explorer'; state.avatar = av; saveState(); renderHUD(); renderProfile(); closeModal(); toast('Profile updated!'); };
}
function showCertificate() {
  if (!isPro()) { toast('Upgrade to Pro or Master to print a certificate.'); navigate('pricing'); return; }
  var u = currentUser();
  openModal('<div class="cert-box"><div class="ci">🏆</div><h2>Certificate of Completion</h2><p>This certifies that</p><div class="cert-name">' + esc(state.name) + '</div><p>is progressing through the Synapse AI Academy with the rank of <b>' + levelInfo().name + '</b>, having completed <b>' + completedCount() + '</b> lessons and earned <b>' + state.xp + ' XP</b>.</p><p style="margin-top:16px;font-size:11px;color:var(--muted)">Synapse · ' + (u ? esc(u.email) : 'Guest') + ' · ' + new Date().toLocaleDateString() + '</p></div><div class="modal-actions"><button class="btn btn-primary" id="printCert">🖨 Print</button><button class="btn btn-ghost" id="closeCert">Close</button></div>');
  $('#printCert').onclick = function () { window.print(); };
  $('#closeCert').onclick = closeModal;
}

/* ---------- Theme engine ---------- */
var THEMES = {
  gold:    { name:'Gold',    accent:'#d6a854', bright:'#f0cd82', deep:'#a67c2e', swatch:'#d6a854' },
  copper:  { name:'Copper',  accent:'#c98a5e', bright:'#e6b184', deep:'#a26a42', swatch:'#c98a5e' },
  sage:    { name:'Sage',    accent:'#8fae87', bright:'#bcd0b5', deep:'#6a8c62', swatch:'#8fae87' },
  mauve:   { name:'Mauve',   accent:'#b891a8', bright:'#dcc0d0', deep:'#916f88', swatch:'#b891a8' },
  ocean:   { name:'Ocean',   accent:'#5b9bd5', bright:'#9cc8ec', deep:'#3d74a8', swatch:'#5b9bd5' },
  emerald: { name:'Emerald', accent:'#4fa887', bright:'#83d1b4', deep:'#347a60', swatch:'#4fa887' },
  crimson: { name:'Crimson', accent:'#cc6b6b', bright:'#ee9d9d', deep:'#a34a4a', swatch:'#cc6b6b' },
  amber:   { name:'Amber',   accent:'#e0a444', bright:'#f5c87a', deep:'#b47d28', swatch:'#e0a444' },
  slate:   { name:'Slate',   accent:'#8fa4b8', bright:'#bfd0de', deep:'#6a8199', swatch:'#8fa4b8' },
  violet:  { name:'Violet',  accent:'#9b7fc4', bright:'#c8b2e6', deep:'#75599e', swatch:'#9b7fc4' }
};

function hexToRgb(hex) {
  var h = hex.replace('#','');
  return parseInt(h.substring(0,2),16) + ',' + parseInt(h.substring(2,4),16) + ',' + parseInt(h.substring(4,6),16);
}

function applyAccent() {
  var t = THEMES[state.accent] || THEMES.gold;
  var root = document.documentElement;
  root.style.setProperty('--accent', t.accent);
  root.style.setProperty('--accent-bright', t.bright);
  root.style.setProperty('--accent-deep', t.deep);
  root.style.setProperty('--accent-rgb', hexToRgb(t.accent));
  root.style.setProperty('--accent-deep-rgb', hexToRgb(t.deep));
  root.style.setProperty('--grad', 'linear-gradient(120deg, ' + t.deep + ' 0%, ' + t.bright + ' 50%, ' + t.deep + ' 100%)');
  root.style.setProperty('--grad-soft', 'linear-gradient(120deg, rgba(' + hexToRgb(t.accent) + ',.14), rgba(' + hexToRgb(t.accent) + ',.05))');
  // update swatch selection and label if present
  $$('.theme-option').forEach(function (b) { b.classList.toggle('sel', (b.dataset.accent || b.dataset.theme) === state.accent); });
  var lbl = $('#themeName');
  if (lbl) lbl.textContent = t.name;
}

function openThemePicker() {
  var h = '<h2>Appearance</h2><p>Choose an accent color and light or dark mode.</p>';
  h += '<div class="theme-section-title">Accent color</div><div class="theme-grid">';
  THEME_IDS.forEach(function (id) {
    var t = THEMES[id];
    h += '<button class="theme-option' + (state.accent === id ? ' sel' : '') + '" data-theme="' + id + '">';
    h += '<span class="theme-dot" style="background:' + t.swatch + '"></span><span>' + t.name + '</span></button>';
  });
  h += '</div>';
  h += '<div class="theme-section-title" style="margin-top:24px">Mode</div><div class="mode-row">';
  h += '<button class="mode-opt' + (!document.body.classList.contains('light') ? ' sel' : '') + '" data-mode="dark">' + ic('foundation','ico-sm') + ' Dark</button>';
  h += '<button class="mode-opt' + (document.body.classList.contains('light') ? ' sel' : '') + '" data-mode="light">' + ic('star','ico-sm') + ' Light</button>';
  h += '</div>';
  h += '<div class="modal-actions"><button class="btn btn-primary" id="themeDone">Done</button></div>';
  openModal(h);
  $$('.theme-option').forEach(function (b) {
    b.onclick = function () {
      state.accent = b.dataset.theme; saveState(); applyAccent();
      $$('.theme-option').forEach(function (x) { x.classList.remove('sel'); });
      b.classList.add('sel');
    };
  });
  $$('.mode-opt').forEach(function (b) {
    b.onclick = function () {
      var light = b.dataset.mode === 'light';
      document.body.classList.toggle('light', light);
      try { localStorage.setItem('synapse_theme', light ? 'light' : 'dark'); } catch (e) {}
      $$('.mode-opt').forEach(function (x) { x.classList.remove('sel'); });
      b.classList.add('sel');
      updateThemeBtnIcon();
    };
  });
  $('#themeDone').onclick = function () { closeModal(); renderProfile(); };
}

function updateThemeBtnIcon() {
  var btn = $('#themeBtn');
  if (!btn) return;
  var light = document.body.classList.contains('light');
  btn.innerHTML = light
    ? '<svg class="ico-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2"/></svg>'
    : '<svg class="ico-moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
}

/* ---------- Hero canvas ---------- */
function initCanvas() {
  var c = $('#heroCanvas'); if (!c) return;
  var ctx = c.getContext('2d');
  var pts = [], w, h;
  function resize() { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; }
  resize();
  window.addEventListener('resize', resize);
  for (var i = 0; i < 40; i++) pts.push({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .0006, vy: (Math.random() - .5) * .0006 });
  function loop() {
    ctx.clearRect(0, 0, w, h);
    pts.forEach(function (p) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > 1) p.vx *= -1; if (p.y < 0 || p.y > 1) p.vy *= -1; });
    for (var i = 0; i < pts.length; i++) {
      for (var j = i + 1; j < pts.length; j++) {
        var dx = (pts[i].x - pts[j].x) * w, dy = (pts[i].y - pts[j].y) * h;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < 110) { ctx.strokeStyle = 'rgba(214,168,84,' + (1 - d / 110) * .18 + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pts[i].x * w, pts[i].y * h); ctx.lineTo(pts[j].x * w, pts[j].y * h); ctx.stroke(); }
      }
      ctx.fillStyle = 'rgba(214,168,84,.5)'; ctx.beginPath(); ctx.arc(pts[i].x * w, pts[i].y * h, 1.6, 0, 6.28); ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', function () {
  $$('.auth-tab').forEach(function (b) { b.onclick = function () { switchAuthTab(b.dataset.tab); }; });
  $('#loginForm').onsubmit = function (e) {
    e.preventDefault();
    var err = $('#loginError'), btn = $('#loginForm button[type="submit"]');
    err.textContent = '';
    if (!supaConfigured()) { err.textContent = 'Supabase is not configured in config.js.'; return; }
    var email = $('#loginEmail').value.trim(), pass = $('#loginPass').value;
    if (!email || !pass) { err.textContent = 'Enter your email and password.'; return; }
    btn.disabled = true; btn.textContent = 'Signing in…';
    supaLogin(email, pass).then(function () {
      showApp(); toast('Welcome back!');
    }).catch(function (ex) {
      err.innerHTML = loginErrorHtml(ex, email);
      var resend = $('#resendConfirm');
      if (resend) resend.onclick = function () {
        supaResend(email).then(function () { toast('Confirmation email sent.'); })
          .catch(function (e2) { toast(e2.message || 'Could not resend email.'); });
      };
    }).then(function () {
      btn.disabled = false; btn.innerHTML = 'Sign in <span class="btn-arrow">→</span>';
    });
  };
  $('#signupForm').onsubmit = function (e) {
    e.preventDefault();
    var err = $('#signupError'), btn = $('#signupForm button[type="submit"]');
    err.textContent = '';
    if (!supaConfigured()) { err.textContent = 'Supabase is not configured in config.js.'; return; }
    var name = $('#signupName').value.trim(), email = $('#signupEmail').value.trim(), pass = $('#signupPass').value;
    if (!name || !email || !pass) { err.textContent = 'Please fill in all fields.'; return; }
    if (pass.length < 6) { err.textContent = 'Password must be at least 6 characters.'; return; }
    btn.disabled = true; btn.textContent = 'Creating account…';
    supaSignup(email, pass, name).then(function (r) {
      if (r.needsConfirmation) {
        switchAuthTab('login');
        $('#loginError').textContent = 'Account created. Check your email to confirm it, then sign in.';
      } else { showApp(); toast('Account created! Welcome to Synapse.'); }
    }).catch(function (ex) {
      err.textContent = ex.message || 'Signup failed.';
    }).then(function () {
      btn.disabled = false; btn.innerHTML = 'Create account <span class="btn-arrow">→</span>';
    });
  };

  // App navigation
  $$('.nav-link').forEach(function (b) { b.onclick = function () { navigate(b.dataset.nav); }; });
  $('#brandHome').onclick = function (e) { e.preventDefault(); navigate('home'); renderHome(); };
  $('#worldSearch').oninput = function () { worldQuery = this.value; renderHome(); };
  $('#heroContinue').onclick = function () { var n = nextLevel(); if (n) openLesson(n.id); };
  $('#sideContinue').onclick = function () { var n = nextLevel(); if (n) openLesson(n.id); };
  $('#howBtn').onclick = showHowModal;
  $('#lessonBack').onclick = function () { stopVideo(); renderHome(); navigate('home'); };
  $('#menuToggle').onclick = function () { $('#sidebar').classList.add('open'); };
  $('#sidebarClose').onclick = function () { $('#sidebar').classList.remove('open'); };
  $('#topAvatar').onclick = function () { navigate('profile'); };
  $('#userMenuBtn').onclick = function () { navigate('profile'); };
  $('#themeBtn').onclick = openThemePicker;
  try { if (localStorage.getItem('synapse_theme') === 'light') { document.body.classList.add('light'); } } catch (e) {}
  updateThemeBtnIcon();

  applyAccent();
  initCanvas();
  $('#authWorlds').textContent = WORLDS.length;
  $('#authLevels').textContent = ALL_LEVELS.length;
  $('#authBadges').textContent = BADGES.length;

  if (!supaConfigured()) {
    writeSession(null);
    showAuth();
    return;
  }
  if (currentUser()) {
    loadRemoteProgress().then(function () {
      stateReady = true;
      showApp();
    }).catch(function (ex) {
      writeSession(null);
      stateReady = false;
      $('#loginError').textContent = '';
      showAuth();
      if (!isSessionError(ex)) toast('Could not sync your account right now. Please sign in again.');
    });
  } else showAuth();
});
