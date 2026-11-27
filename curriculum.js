/* ============================================================
   SYNAPSE — Extended Curriculum & Certification Paths
   100 worlds · 1000 lessons · 100 badges · industry-aligned certification paths
   Loaded before app.js. Exposes window.SYNAPSE_CURRICULUM and
   window.SYNAPSE_CERTS.
   ============================================================ */

/* Compact topic bank: [ lessonTitle, keyConcept, whyItMatters, practiceTask ] */
var SYN_GAME = ['quiz','match','quiz','sort','prompt','quiz','match','quiz','sort','prompt'];

/* Helpers to build a world compactly from a list of topics */
function W(id, name, icon, color, tier, badge, desc, topics) {
  return { id:id, name:name, icon:icon, color:color, tier:tier, badge:badge, desc:desc, topics:topics };
}

var SYN_WORLDS = [
/* ---------------- FOUNDATIONS (10) ---------------- */
W('foundations','Foundations of AI','foundation','#d6a854','Foundation','genesis','What AI is, how it learns, and where it is used.',[
 ['What is AI?','AI is math, data and code working together','Systems learn patterns instead of following fixed rules','Identify three AI systems you used today and how they learned'],
 ['AI, ML & Deep Learning','AI is the umbrella; ML and deep learning are subsets','Knowing the nesting prevents category mistakes','Draw the AI ⊃ ML ⊃ DL relationship from memory'],
 ['The History of AI','Turing, perceptrons, expert systems, deep learning, transformers','Context explains why today’s tools work','Map each era to the bottleneck it solved'],
 ['AI All Around You','Ranking, vision, speech and assistants are everyday AI','Recognizing AI builds intuition for where it applies','Classify five products as AI or rule-based'],
 ['How AI Systems Are Built','Frame, collect, train, evaluate, deploy, monitor','The lifecycle repeats; deployment is not the end','Sketch the full lifecycle for a chosen problem'],
 ['Narrow vs General AI','Every real system today is narrow (ANI)','Setting expectations avoids hype and misuse','Explain why a chess AI cannot tie its shoes'],
 ['Data Is Everything','Model quality is bounded by data quality','Garbage in, garbage out','Find a biased dataset and describe its impact'],
 ['Patterns, Features & Labels','Features are inputs; labels are correct answers','The right representation makes learning possible','List features and labels for a house-price model'],
 ['Supervised vs Unsupervised','Supervised uses labels; unsupervised finds structure','Choosing the right paradigm is the first design decision','Sort five tasks into supervised or unsupervised'],
 ['The Learning Mindset','AI improves by measuring error and reducing it','Iteration is the core skill of an AI practitioner','Design a simple measure of error for a daily task']
]),
W('math','Mathematics for AI','math','#c9956b','Foundation','mathematician','The linear algebra, calculus and optimization AI is written in.',[
 ['Vectors & Matrices','Vectors represent items; matrices hold batches','Every model input becomes a number array','Reshape a batch of images into a tensor'],
 ['Dot Product & Similarity','Dot product measures alignment between vectors','It powers attention and retrieval','Compute cosine similarity for two word vectors'],
 ['Matrix Multiplication','Shapes must align: (m×n)(n×p) = (m×p)','Shape errors are the most common bug','Verify shapes for a linear layer'],
 ['Eigenvectors & PCA','Eigenvectors reveal directions a transform preserves','PCA compresses data by keeping variance','Project 2D points onto the first principal component'],
 ['Derivatives','A derivative measures sensitivity to change','Gradients tell models which way to adjust','Compute a simple derivative by hand'],
 ['The Chain Rule','Composite functions are differentiated layer by layer','Backpropagation is the chain rule at scale','Chain two derivatives together'],
 ['Gradients','The gradient points uphill toward steepest increase','Descent steps opposite the gradient','Sketch a gradient on a contour plot'],
 ['Probability Basics','Models output probabilities, not certainties','Uncertainty is a first-class output','Interpret a 70% confidence prediction'],
 ['Bayes Rule','Posterior ∝ likelihood × prior','It formalizes updating beliefs with evidence','Solve a simple medical-test Bayes problem'],
 ['Optimization','Convex problems have one minimum; deep nets do not','Optimizer choice changes training dynamics','Compare SGD and Adam on a toy loss']
]),
W('statistics','Statistics for AI','math','#b8a06c','Foundation','scholar','Distributions, inference, uncertainty and calibration.',[
 ['Distributions','Bernoulli, Gaussian and categorical model outcomes','Choosing a distribution shapes the loss','Match a dataset to a plausible distribution'],
 ['Mean, Variance & Standard Deviation','Mean is center; variance is spread','Standardizing features stabilizes training','Standardize a small numeric dataset'],
 ['Sampling','Samples estimate population properties','Bad sampling creates biased models','Design a representative sample'],
 ['Hypothesis Testing','Tests quantify whether an effect is real','Avoid claiming false discoveries','Interpret a p-value correctly'],
 ['Confidence Intervals','Intervals express uncertainty in estimates','Point estimates hide variability','Build a simple confidence interval'],
 ['Correlation vs Causation','Correlation does not imply causation','Causal claims need experiments','Find a spurious correlation example'],
 ['Cross-Entropy','Cross-entropy measures distribution mismatch','It is the standard classification loss','Compute loss for a predicted probability'],
 ['Calibration','Calibration means confidence matches frequency','Well-calibrated probabilities support decisions','Check calibration of a simple classifier'],
 ['Bias-Variance Tradeoff','Total error = bias² + variance + noise','The tradeoff guides model complexity','Identify underfitting vs overfitting from curves'],
 ['Statistical Significance','Significance separates signal from noise','Replication matters more than one result','Design an experiment with a control group']
]),
W('neural-nets','Neural Networks','neural','#8fae87','Foundation','thinker','Neurons, activations, backpropagation and stable training.',[
 ['Meet the Neuron','Inputs × weights + bias, then activation','The neuron is the atom of deep learning','Tune a single neuron to act as OR gate'],
 ['Activation Functions','ReLU, sigmoid, tanh, softmax','Nonlinearity lets networks approximate anything','Compare ReLU and sigmoid gradients'],
 ['Layers & Depth','Input, hidden and output layers transform data','Depth builds progressively abstract features','Count parameters in a small network'],
 ['The Forward Pass','Data flows forward to a prediction','It is the first half of training','Trace a 2-layer forward pass'],
 ['Backpropagation','Gradients flow backward via the chain rule','It makes learning efficient','Derive one layer’s gradient'],
 ['Loss Functions','MSE for regression, cross-entropy for classes','Loss defines what wrong means','Pick a loss for two different tasks'],
 ['Gradient Descent','Weights move opposite the gradient','Step size controls stability','Watch convergence on a bowl-shaped loss'],
 ['Learning Rate','Too large diverges; too small stalls','It is the most important hyperparameter','Compare three learning rates'],
 ['Initialization','Xavier and He prevent vanishing signals','Bad starts can kill training','Choose initialization for ReLU'],
 ['Normalization','Batch and layer norm stabilize activations','Normalization enables deeper networks','Add normalization to a toy network']
]),
W('machine-learning','Machine Learning','ml','#a488b8','Foundation','scholar','Supervised, unsupervised and ensemble learning from first principles.',[
 ['Supervised Learning','Learn a mapping from features to labels','It covers most business ML tasks','Label ten examples by hand'],
 ['Regression','Regression predicts continuous numbers','MSE is the default objective','Fit a line to a tiny dataset'],
 ['Classification','Classification predicts categories','Decision thresholds trade precision and recall','Classify emails as spam or not'],
 ['Features','Features are the clues the model sees','Good features beat fancy models','Engineer a useful feature'],
 ['Labels & Ground Truth','Labels are the answers used in training','Label quality sets the ceiling','Audit a label set for errors'],
 ['Unsupervised Learning','Find structure without labels','Clustering and PCA are core tools','Cluster a small dataset'],
 ['Overfitting','Memorizing training data fails on new data','Generalization is the real goal','Spot overfitting in two loss curves'],
 ['Cross-Validation','K-fold gives a steadier performance estimate','One split can be misleading','Run 5-fold validation conceptually'],
 ['Ensembles','Combine models to reduce error','Bagging reduces variance; boosting reduces bias','Explain why forests beat single trees'],
 ['Model Selection','Choose by validation performance, never test','Leakage inflates scores silently','Design a clean train/val/test split']
]),
W('deep-learning','Deep Learning','deep','#c98a8a','Intermediate','coder','Training loops, optimizers, regularization and debugging.',[
 ['The Training Loop','Forward, loss, backward, update','Everything else is a refinement of this loop','Write the loop in pseudocode'],
 ['Batches & Epochs','Batches trade gradient noise for speed','Epoch count controls exposure','Explain batch size effects'],
 ['SGD & Momentum','Momentum accumulates past directions','It smooths noisy updates','Visualize momentum on a slope'],
 ['Adam','Adam adapts step size per parameter','It is the default optimizer','List the quantities Adam tracks'],
 ['Learning Rate Schedules','Warmup and decay improve convergence','Schedules stabilize large-batch training','Sketch a cosine schedule'],
 ['Regularization','Weight decay and dropout fight overfitting','Simpler models generalize better','Add dropout to a network'],
 ['Data Augmentation','Transformed copies expand the dataset','Augmentation is domain-specific','List useful image augmentations'],
 ['Early Stopping','Stop when validation stops improving','It prevents wasted training','Design an early-stopping rule'],
 ['Vanishing & Exploding Gradients','Repeated small derivatives shrink signals','Skip connections help deep nets','Diagnose a flat loss curve'],
 ['Debugging Training','Check data first, then loss curves','Most bugs are in preprocessing','Build a training debug checklist']
]),
W('data-engineering','Data Engineering','data','#b8a06c','Intermediate','builder','Pipelines, storage, quality and reliable datasets.',[
 ['Data Pipelines','ETL and ELT move raw data into usable form','Pipelines must be repeatable','Sketch an ingestion pipeline'],
 ['Raw vs Curated','Raw data is immutable; curated is modeled','Separation aids reproducibility','Organize a two-layer data lake'],
 ['Schema & Contracts','Contracts define expected fields and types','Schema changes break models','Write a simple data contract'],
 ['Missing Values','Missingness patterns carry meaning','Imputation choices bias results','Choose an imputation strategy'],
 ['Outliers','Outliers can be signal or error','Handling depends on domain','Investigate an extreme value'],
 ['Feature Stores','One definition shared by training and serving','They prevent train-serve skew','Describe a feature store’s role'],
 ['Point-in-Time Correctness','Use only data available at prediction time','It prevents temporal leakage','Find a leakage bug'],
 ['Data Versioning','Version datasets like code','Reproducibility requires it','Name a dataset version scheme'],
 ['Data Drift','Input distributions change over time','Drift degrades models silently','Monitor a feature distribution'],
 ['Dataset Documentation','Dataset cards record scope and limits','Documentation prevents misuse','Write a short dataset card']
]),
W('feature-engineering','Feature Engineering','data','#cc8f5e','Intermediate','builder','Turning raw data into signals models can learn from.',[
 ['Encoding Categories','One-hot, target and ordinal encoding','Wrong encoding misleads models','Encode a categorical column'],
 ['Scaling','Standardization and normalization','Scale-sensitive models need it','Standardize a skewed feature'],
 ['Binning','Binning turns continuous into categorical','It captures nonlinearity','Bin an age feature'],
 ['Interactions','Products and ratios carry signal','Domain knowledge guides them','Create an interaction feature'],
 ['Text Features','Bag-of-words, TF-IDF, n-grams','They are the bridge to embeddings','Build a TF-IDF vector'],
 ['Time Features','Lag, rolling windows, seasonality','Time-aware features prevent leakage','Create a 7-day rolling mean'],
 ['Domain Features','Features encode expert knowledge','They often beat generic ones','List domain features for churn'],
 ['Feature Selection','Remove irrelevant and redundant features','Simpler models generalize','Select top features by importance'],
 ['Leakage','Future information enters features','Leakage invalidates evaluation','Spot a leaky feature'],
 ['Feature Monitoring','Track feature distributions in production','Drift starts at the feature level','Set a feature alert threshold']
]),
W('validation','Model Validation','evaluation','#a488b8','Intermediate','critic','Splitting, metrics and trustworthy evaluation.',[
 ['Train/Val/Test','Three sets serve three purposes','Test is touched once','Design a clean split'],
 ['K-Fold CV','Cross-validation averages over splits','It reduces variance of estimates','Describe stratified k-fold'],
 ['Stratification','Preserve class ratios in splits','It matters for imbalanced data','Stratify a rare-class split'],
 ['Leakage','Leakage inflates offline scores','Preprocessing must fit on train only','Find three leakage sources'],
 ['Hyperparameter Tuning','Grid, random and Bayesian search','Tune on validation, never test','Plan a search budget'],
 ['Accuracy','Accuracy misleads on imbalance','Always pair with other metrics','Show a misleading accuracy case'],
 ['Precision & Recall','Precision is quality of flags; recall is coverage','Threshold changes the tradeoff','Compute both from a confusion matrix'],
 ['F1 & AUC','F1 balances precision and recall','AUC ranks without a threshold','Choose a metric for a task'],
 ['Confusion Matrix','It reveals error types','Errors have different costs','Read a confusion matrix'],
 ['Test Set Discipline','The test set is sacred','Repeated peeking overfits the test','Set a test-use policy']
]),
W('optimization','Optimization Methods','math','#c9956b','Advanced','mathematician','Convexity, gradients, momentum and adaptive methods.',[
 ['Convex vs Non-Convex','Convex has one global minimum','Deep nets are non-convex','Identify a convex function'],
 ['Local Minima','High-dimensional minima are often good','Perfect optima are unnecessary','Explain flat minima'],
 ['Saddle Points','Saddles curve up and down','They slow training more than minima','Visualize a saddle'],
 ['Gradient Clipping','Clipping prevents exploding steps','It stabilizes RNN training','Clip a large gradient'],
 ['Momentum','Momentum smooths noisy gradients','It accelerates consistent directions','Update weights with momentum'],
 ['RMSProp','Per-parameter scaling based on recent gradients','It adapts to sparse features','Compare RMSProp and Adam'],
 ['Adam','Adam combines momentum and RMSProp','It is the practical default','State Adam’s two moments'],
 ['Weight Decay','Decay penalizes large weights','It acts as regularization','Add decay to an optimizer'],
 ['Schedules','Warmup, cosine, step decay','Schedules improve convergence','Design a warmup schedule'],
 ['Second-Order Methods','Hessian-based methods use curvature','They are costly at scale','Name a practical approximation']
]),
/* ---------------- CORE ML & PERCEPTION (10) ---------------- */
W('linear-models','Linear Models','ml','#8fae87','Foundation','scholar','Regression, logistic regression and decision boundaries.',[
 ['Linear Regression','ŷ = w·x + b minimizes MSE','It is the simplest baseline','Fit a line by eye'],
 ['Logistic Regression','Sigmoid maps a score to probability','It yields a soft decision boundary','Compute a sigmoid output'],
 ['Decision Boundary','A line or hyperplane separates classes','Nonlinearity needs new features','Draw a boundary in 2D'],
 ['MSE','Mean squared error penalizes large misses','It is sensitive to outliers','Compute MSE by hand'],
 ['Regularization','Ridge uses L2; Lasso uses L1','Lasso can zero coefficients','Compare Ridge and Lasso'],
 ['Multicollinearity','Correlated features destabilize weights','Regularization helps','Detect correlated features'],
 ['Residuals','Residuals reveal model misspecification','Plot them to find patterns','Interpret a residual plot'],
 ['Interpretability','Linear weights are directly readable','Coefficients show direction and strength','Explain a coefficient'],
 ['Baselines','Simple models set the bar','Complex models must beat them','Build a majority-class baseline'],
 ['When Linear Works','Linear shines with clear, sparse signals','Do not default to deep learning','Pick a linear-suitable task']
]),
W('tree-ensembles','Trees & Ensembles','ml','#a488b8','Intermediate','scholar','Decision trees, bagging, random forests and boosting.',[
 ['Decision Trees','Trees split on features to maximize purity','They are easy to explain','Trace a path through a tree'],
 ['Gini & Entropy','Split criteria measure impurity','Lower impurity means purer groups','Compute Gini for a split'],
 ['Pruning','Pruning limits tree complexity','It reduces overfitting','Choose a max depth'],
 ['Bagging','Bootstrap samples reduce variance','Trees are built in parallel','Explain bootstrap sampling'],
 ['Random Forest','Forests add random feature subsets','Decorrelation improves averaging','List forest hyperparameters'],
 ['Boosting','Boosting fits residuals sequentially','It reduces bias','Describe AdaBoost intuition'],
 ['Gradient Boosting','Each tree fits the gradient of the loss','It dominates tabular data','Name the residual step'],
 ['XGBoost & LightGBM','Efficient implementations with regularization','They are competition staples','List one advantage of each'],
 ['Feature Importance','Trees reveal which features matter','Permutation importance is more reliable','Compute a simple importance'],
 ['Trees vs Deep Learning','Trees win on tabular data','Deep learning wins on unstructured data','Choose a model for two datasets']
]),
W('clustering','Clustering & Dimensionality','ml','#b8a06c','Intermediate','scholar','Unsupervised grouping and representation compression.',[
 ['K-Means','Assign to nearest centroid, then update','It assumes roughly spherical clusters','Run k-means for k=3'],
 ['Choosing k','Elbow and silhouette guide k','Evaluation is often subjective','Interpret an elbow plot'],
 ['DBSCAN','Density-based clustering finds irregular shapes','It handles outliers','Compare DBSCAN and k-means'],
 ['Hierarchical Clustering','Builds a tree of groupings','Dendrograms show structure','Read a dendrogram'],
 ['PCA','Projects onto directions of maximum variance','It compresses while preserving structure','Find the first component'],
 ['Explained Variance','It tells how much information survives','It guides component count','Read a scree plot'],
 ['t-SNE & UMAP','They preserve local structure for visualization','They are not for clustering','Visualize embeddings with UMAP'],
 ['Scaling for Clustering','Distance methods are unit-sensitive','Standardize before clustering','Scale features before k-means'],
 ['Anomaly Detection','Find points far from the bulk','It is unsupervised outlier detection','Flag an anomalous point'],
 ['Evaluating Clusters','Silhouette and domain checks','Ground truth is often absent','Assess a clustering result']
]),
W('computer-vision','Computer Vision','vision','#7fa89a','Intermediate','seer','Teaching machines to interpret images and video.',[
 ['Image Representation','Pixels, channels and color spaces','The model sees arrays, not pictures','Describe an RGB tensor'],
 ['Classification','Assign one label to an image','It is the simplest vision task','Classify a synthetic image'],
 ['Object Detection','Find objects with bounding boxes','IoU measures localization quality','Draw a bounding box'],
 ['Segmentation','Label each pixel by class','It enables precise boundaries','Segment a simple shape'],
 ['Augmentation','Flips, crops and color jitter improve robustness','Vision data is expensive','List useful augmentations'],
 ['Transfer Learning','Reuse pretrained visual features','It works with small datasets','Fine-tune a pretrained model'],
 ['Data Bias','Lighting and demographics affect performance','Audit across subgroups','Find a vision bias case'],
 ['Occlusion & Blur','Real images are imperfect','Training must include hard cases','Add blur augmentation'],
 ['Edge Constraints','Vision models are compute-heavy','Latency matters in products','Choose a lightweight model'],
 ['Vision Evaluation','mAP and IoU measure detection quality','Accuracy alone is insufficient','Compute a simple IoU']
]),
W('cnn','Convolutional Networks','vision','#c98a8a','Intermediate','seer','Convolutions, pooling and classic architectures.',[
 ['Convolution','A filter slides over the image','It detects local patterns','Apply a simple edge filter'],
 ['Padding','Padding preserves spatial size','Same vs valid changes output shape','Compute output size'],
 ['Stride','Stride controls resolution and cost','Larger stride loses detail','Set a stride of 2'],
 ['Pooling','Pooling summarizes regions','It reduces parameters','Apply max pooling'],
 ['Receptive Field','Deeper neurons see more of the image','It grows with layers','Compute a receptive field'],
 ['LeNet & AlexNet','Early CNNs proved the approach','Depth and data enabled breakthroughs','Compare the two architectures'],
 ['VGG','VGG used small uniform filters','Simplicity scaled well','Describe VGG’s pattern'],
 ['ResNet','Skip connections enable very deep nets','They solve degradation','Draw a residual block'],
 ['Batch Norm in CNNs','Normalization stabilizes deep training','It allows higher learning rates','Place norm after convolution'],
 ['Fine-Tuning CNNs','Freeze early layers; train the head','It adapts to new domains','Plan a fine-tuning schedule']
]),
W('nlp','Natural Language Processing','language','#d4a24c','Intermediate','linguist','Text processing, tasks and language-model evaluation.',[
 ['Tokenization','Text is split into model units','Subwords handle rare words','Tokenize a sentence manually'],
 ['Normalization','Case, punctuation and unicode matter','Consistency improves learning','Normalize a messy text'],
 ['Bag of Words','Text becomes a count vector','It ignores word order','Build a BoW vector'],
 ['TF-IDF','TF-IDF weights rare, informative terms','It reduces common-word noise','Compute TF-IDF for two docs'],
 ['Sentiment Analysis','Classify emotional tone','It is a common business task','Label three reviews'],
 ['Named Entity Recognition','Extract names, dates and places','It structures unstructured text','Find entities in a sentence'],
 ['Summarization','Condense text while keeping meaning','Faithfulness matters','Summarize a paragraph'],
 ['Question Answering','Ground answers in a passage','It reduces hallucination','Answer a question from context'],
 ['Translation','Map text across languages','Low-resource languages remain hard','List translation challenges'],
 ['Language Evaluation','BLEU, ROUGE and human judgment','Metrics miss nuance','Choose an eval metric']
]),
W('embeddings','Embeddings & Representation','language','#b891a8','Intermediate','linguist','Vector representations of words, sentences and documents.',[
 ['What Is an Embedding','Meaning becomes a position in vector space','Similar items sit close together','Sketch an embedding space'],
 ['Word2vec','Predict context words to learn vectors','It captures analogy structure','Test king − man + woman'],
 ['GloVe','Global co-occurrence statistics form vectors','It combines count and prediction','Compare Word2vec and GloVe'],
 ['Contextual Embeddings','Meaning changes with context','Static vectors cannot resolve polysemy','Compare two uses of bank'],
 ['Sentence Embeddings','Pool token vectors into one vector','They power semantic search','Embed two sentences'],
 ['Cosine Similarity','Angle compares meaning ignoring magnitude','It is the standard retrieval metric','Compute similarity of two embeddings'],
 ['Embedding Dimensions','More dimensions encode finer distinctions','They cost memory and data','Choose a dimension budget'],
 ['Domain Adaptation','General embeddings miss domain terms','Fine-tune on domain text','List domain-specific terms'],
 ['Embedding Evaluation','Similarity and downstream tasks','Intrinsic scores can mislead','Evaluate embeddings on a task'],
 ['Embedding Storage','Millions of vectors need indexes','ANN makes search fast','Describe an ANN index']
]),
W('sequence-models','Sequence Models','language','#a488b8','Advanced','linguist','RNNs, LSTMs and the road to attention.',[
 ['Sequences','Order matters for language and time','Fixed-size models lose order','Name three sequence tasks'],
 ['RNNs','Recurrence carries state across steps','They process tokens one at a time','Unroll an RNN'],
 ['Vanishing Gradients','Long sequences lose signal','It limits memory','Explain why gradients shrink'],
 ['LSTM','Gates control what is kept and forgotten','It captures longer dependencies','Name the three gates'],
 ['GRU','A simpler gated recurrent unit','It is faster to train','Compare GRU and LSTM'],
 ['Bidirectional RNNs','Read forward and backward','They use future context','When bidirectionality is valid'],
 ['Attention as Memory','Attention lets a model look back','It replaces recurrence','Describe attention intuitively'],
 ['Seq2Seq','Encoder and decoder map sequences','It powers translation','Draw a seq2seq model'],
 ['Teacher Forcing','Train with ground-truth previous tokens','It speeds training but causes exposure bias','Explain the mismatch'],
 ['Why Transformers Won','Parallelism and long-range links','They scale better','List two Transformer advantages']
]),
W('transformers','Transformers','transformer','#b891a8','Advanced','architect','Attention, positional encoding and efficient architecture.',[
 ['Self-Attention','Each token weighs all other tokens','It is the core operation','Compute a tiny attention matrix'],
 ['Queries, Keys, Values','Learned projections produce Q, K, V','They define what to look for','Identify Q, K, V roles'],
 ['Scaled Dot Product','Attention = softmax(QKᵀ/√d)V','Scaling stabilizes softmax','Explain the √d factor'],
 ['Multi-Head Attention','Parallel heads learn different links','Outputs are concatenated','List possible head specializations'],
 ['Positional Encoding','Attention is permutation invariant','Position must be injected','Compare sinusoidal and RoPE'],
 ['Encoder & Decoder','Stacks of repeated blocks','They serve different roles','Name the sublayers'],
 ['Residual Connections','Skip paths stabilize deep stacks','They ease gradient flow','Draw a residual path'],
 ['Layer Normalization','Normalizes across features per token','It stabilizes training','Place norm correctly'],
 ['Feed-Forward Layers','Apply the same MLP to each token','They add nonlinearity','Describe the FFN shape'],
 ['Efficient Attention','O(n²) cost motivates sparse variants','FlashAttention saves memory','Name two efficiency tricks']
]),
W('attention','Attention Mechanisms','transformer','#d4a24c','Advanced','architect','How attention works, why it scales, and how it is optimized.',[
 ['Attention Intuition','Attention is weighted lookup','It lets models focus','Describe attention as search'],
 ['Softmax Weighting','Scores become a probability distribution','Weights sum to one','Compute a softmax'],
 ['Cross-Attention','Queries from one source, keys from another','It connects encoder and decoder','Find a cross-attention use'],
 ['Causal Masking','Future tokens are hidden','It enables autoregressive generation','Draw a causal mask'],
 ['Attention Maps','Weights reveal what the model focused on','Interpretation needs care','Read a simple attention map'],
 ['Multi-Head Diversity','Heads specialize in syntax and reference','Not all heads are useful','Prune an unimportant head'],
 ['Relative Position','Bias scores by token distance','It helps long contexts','Explain relative position'],
 ['Sparse Attention',' attend to a subset of tokens','It reduces quadratic cost','Name a sparse pattern'],
 ['KV Cache','Reuse past keys and values during decoding','It speeds generation','Explain cache growth'],
 ['Attention vs Recurrence','Attention is parallel; RNNs are sequential','Parallelism enables scale','Compare the two']
]),
/* ---------------- GENERATIVE & LLMS (10) ---------------- */
W('llm','Large Language Models','llm','#d6a854','Advanced','llm','How LLMs are trained, used, evaluated and limited.',[
 ['Next-Token Prediction','LLMs predict the most likely next token','Repeated prediction forms answers','Complete a sentence by guessing tokens'],
 ['Tokens','Text is split into subword units','Token count drives cost and context','Compare tokens to words'],
 ['Pretraining','Huge corpora teach language patterns','Knowledge is encoded in weights','Describe a pretraining corpus'],
 ['Transformers in LLMs','Stacked decoder blocks form the backbone','Depth and width define capacity','Count layers in a named model'],
 ['Emergent Abilities','Some skills appear at scale','They are not explicitly trained','Name an emergent ability'],
 ['In-Context Learning','Examples in the prompt teach the task','No weight updates are needed','Write a few-shot prompt'],
 ['Hallucinations','Confident false outputs come from guessing','Grounding reduces them','Find a hallucination example'],
 ['Context Windows','Only tokens in the window are visible','Long contexts cost more','Plan content within a window'],
 ['Knowledge Cutoff','Training data has a date limit','Recent facts need retrieval','Check a model’s cutoff'],
 ['Capability Limits','Reasoning and math remain uneven','Know when to verify','List tasks needing verification']
]),
W('pretraining','Pretraining & Scaling','llm','#b891a8','Advanced','llm','Data, compute, scaling laws and emergent behavior.',[
 ['Training Corpora','Web, books and code form the data mix','Composition shapes behavior','List sources in a corpus'],
 ['Data Cleaning','Deduplication and filtering improve quality','Bad data poisons models','Design a cleaning step'],
 ['Tokenizers','BPE and WordPiece build subword vocabularies','They affect multilingual coverage','Tokenize a rare word'],
 ['Objective Design','Next-token and masked objectives','Objective defines the skill','Compare the two objectives'],
 ['Scaling Laws','Loss improves predictably with compute','Budget planning relies on them','State the scaling tradeoff'],
 ['Compute Budget','Parameters, data and compute must balance','More of one cannot replace all','Plan a small training budget'],
 ['Emergence','Abilities appear at thresholds','Evaluation must track scale','Track a capability across sizes'],
 ['Data Contamination','Benchmark data leaks into training','It inflates scores','Detect possible contamination'],
 ['Checkpoints','Save model states during training','They enable rollback and study','Plan a checkpoint schedule'],
 ['Cost of Training','Training is a large fixed cost','Inference cost dominates later','Estimate training cost drivers']
]),
W('prompt-eng','Prompt Engineering','prompt','#7fa89a','Intermediate','promptmaster','Designing prompts that produce reliable, useful outputs.',[
 ['Prompt Anatomy','Role, task, audience, format, tone','Structure reduces ambiguity','Write a structured prompt'],
 ['Clarity','Vague prompts produce vague answers','Specificity is the cheapest improvement','Rewrite a vague prompt'],
 ['Few-Shot Examples','Examples demonstrate the pattern','They steer format and style','Add two examples to a prompt'],
 ['Chain of Thought','Ask for intermediate steps','It improves multi-step tasks','Write a step-by-step prompt'],
 ['Self-Consistency','Sample several paths and vote','It reduces random errors','Design a voting prompt'],
 ['Structured Output','Request JSON or schemas','It makes output machine-usable','Write a JSON-output prompt'],
 ['Constraints','State length, exclusions and format','Constraints focus the answer','Add three constraints'],
 ['Iteration','Prompts improve through testing','Treat prompts like code','Keep a prompt changelog'],
 ['Prompt Injection','External text can override instructions','Treat data as data','Design a delimiter strategy'],
 ['Prompt Evaluation','Test prompts on representative cases','Anecdotes mislead','Build a small prompt eval set']
]),
W('reasoning','Reasoning & Problem Solving','prompt','#b891a8','Advanced','promptmaster','Step-by-step reasoning, search and verification.',[
 ['Reasoning Models','Models spend compute at inference','Test-time compute trades cost for accuracy','Explain test-time scaling'],
 ['Decomposition','Break a goal into subproblems','It reduces cognitive load','Decompose a complex task'],
 ['Chain of Thought','Intermediate steps expose reasoning','They enable verification','Write a CoT example'],
 ['Self-Reflection','Ask the model to critique its answer','It catches some errors','Add a reflection step'],
 ['Search','Explore multiple solution paths','Search beats single-pass guessing','Design a simple search loop'],
 ['Verification','Check answers with tools or rules','Verification reduces hallucination','Verify a numeric answer'],
 ['Process Rewards','Reward good reasoning steps','Outcome-only rewards are sparse','Explain process supervision'],
 ['Tool-Use Reasoning','Use calculators and code for precision','Models are weak at arithmetic','Delegate a calculation'],
 ['Reasoning Limits','More tokens do not guarantee correctness','Know when to stop','Identify a reasoning failure'],
 ['Cost of Reasoning','Longer reasoning costs latency and money','Route easy tasks to fast paths','Design a routing rule']
]),
W('rag','Retrieval-Augmented Generation','rag','#a89878','Advanced','retriever','Grounding answers in external, current knowledge.',[
 ['Why RAG','Models cannot see private or recent data','Retrieval adds freshness and citations','Name three RAG use cases'],
 ['Chunking','Split documents at semantic boundaries','Chunk size affects recall','Choose a chunk size'],
 ['Embedding Models','Dense retrieval maps text to vectors','Domain models improve recall','Pick an embedding model'],
 ['Vector Search','Nearest neighbors find relevant chunks','ANN trades recall for speed','Explain HNSW briefly'],
 ['Hybrid Search','Combine keyword and vector retrieval','It improves precision','Design a hybrid query'],
 ['Reranking','A second model reorders candidates','It improves top-k quality','Add a reranker'],
 ['Augmentation','Inject retrieved context into the prompt','Cite sources in the answer','Write an augmented prompt'],
 ['Abstention','Say I don’t know when evidence is weak','It prevents fabrication','Set an abstention rule'],
 ['Groundedness','Answers must be supported by sources','It is a core RAG metric','Check a claim against context'],
 ['RAG Evaluation','Measure retrieval and generation separately','End-to-end metrics hide causes','List three RAG metrics']
]),
W('vector-db','Vector Databases','rag','#a89878','Advanced','retriever','Storing, indexing and querying embeddings at scale.',[
 ['Vector Search Basics','Similarity search finds near vectors','It enables semantic retrieval','Run a toy similarity query'],
 ['Exact vs ANN','Exact is slow at scale','ANN trades a little recall','Compare the two approaches'],
 ['HNSW','Graph-based index with layers','It is fast and widely used','Describe HNSW layers'],
 ['IVF & PQ','Partition and compress vectors','They reduce memory','Explain IVF indexing'],
 ['Metadata Filters','Filters constrain the candidate set','They improve precision','Add a date filter'],
 ['Distance Metrics','Cosine, dot product and Euclidean','Metric choice matters','Pick a metric for text'],
 ['Index Tuning','Recall, speed and memory trade off','Tune for your SLA','List two tuning knobs'],
 ['Hybrid Indexes','Combine dense and sparse signals','They handle keywords and meaning','Design a hybrid index'],
 ['Freshness','Indexes must reflect new documents','Incremental updates matter','Plan an update strategy'],
 ['Cost','Vector search has memory and compute cost','Budget for scale','Estimate index memory']
]),
W('fine-tuning','Fine-Tuning','tuning','#cc8f5e','Advanced','tuner','Adapting pretrained models to your tasks and style.',[
 ['When to Fine-Tune','Prompting first, RAG for knowledge, fine-tuning for behavior','Do not fine-tune prematurely','Decide for three scenarios'],
 ['Instruction Data','Curate prompt-response pairs','Quality beats quantity','Write a good training pair'],
 ['Formatting','Consistent templates matter','Format errors teach bad habits','Design a response template'],
 ['Training Recipe','Low learning rate, few epochs','Overfitting is a real risk','Plan a fine-tuning run'],
 ['Catastrophic Forgetting','Narrow training erases general skills','Mix general data','Explain the forgetting risk'],
 ['Evaluation','Test on held-out real tasks','Benchmarks alone are insufficient','Build a fine-tune eval set'],
 ['LoRA','Train low-rank updates on frozen weights','It is cheap and reversible','Describe LoRA matrices'],
 ['QLoRA','Fine-tune quantized base models','It reduces memory further','Compare LoRA and QLoRA'],
 ['Adapters','Small modules inserted between layers','They are task-specific','Explain adapter placement'],
 ['Deployment','Merge or serve adapter weights','Latency and size matter','Choose a serving strategy']
]),
W('peft','Parameter-Efficient Tuning','tuning','#c98a5e','Advanced','tuner','LoRA, adapters, prefixes and low-memory adaptation.',[
 ['Why PEFT','Full fine-tuning is expensive','PEFT trains a tiny fraction of weights','Compare parameter counts'],
 ['LoRA Rank','Rank controls capacity and cost','Higher rank is not always better','Pick a rank for a task'],
 ['LoRA Alpha','Scaling factor affects update magnitude','It interacts with rank','Explain alpha scaling'],
 ['Target Modules','Choose which layers get adapters','Attention projections are common','List target modules'],
 ['Adapters','Insert small bottleneck layers','They preserve the base model','Draw an adapter block'],
 ['Prefix Tuning','Learned prefixes steer attention','No weights change','Describe prefix tuning'],
 ['Prompt Tuning','Learn soft prompt vectors','They are compact','Compare soft and hard prompts'],
 ['QLoRA','Quantized base plus LoRA','It fits large models on small GPUs','Explain 4-bit quantization'],
 ['Merging','Merge adapters into base weights','It simplifies serving','Plan a merge step'],
 ['Multi-Adapter Serving','Serve one base with many adapters','It saves memory','Design an adapter router']
]),
W('rlhf','RLHF & Alignment','tuning','#b891a8','Advanced','tuner','Human preferences, reward models and safe behavior.',[
 ['Alignment Goal','Helpful, harmless, honest','These goals can conflict','Rank the three goals'],
 ['Preference Data','Humans compare candidate answers','Comparisons are easier than scores','Design a comparison task'],
 ['Reward Model','A model learns to score responses','It distills preferences','Train a tiny reward model conceptually'],
 ['PPO','Optimize policy against reward','It is stable but complex','Describe the PPO loop'],
 ['DPO','Learn directly from preferred pairs','It skips the reward model','Compare DPO and PPO'],
 ['KL Penalty','Keep the policy near the reference','It prevents drift','Explain the KL term'],
 ['Refusal Behavior','Models must decline unsafe requests','Over-refusal hurts usefulness','Tune a refusal policy'],
 ['Red Teaming','Probe for failure modes','It finds hidden harms','Design a red-team prompt set'],
 ['Reward Hacking','Models exploit the reward model','Monitor for gaming','Spot a reward hack'],
 ['Continuous Alignment','Behavior drifts after updates','Re-evaluate every release','Plan an alignment check']
]),
W('diffusion','Diffusion & Generative Vision','llm','#c084fc','Advanced','polyglot','Diffusion models and image generation.',[
 ['Diffusion Intuition','Learn to reverse noise addition','Generation starts from noise','Describe the forward process'],
 ['Denoising','A network predicts and removes noise','It is trained on many steps','Explain the denoising objective'],
 ['Schedules','Noise schedules control difficulty','They affect sample quality','Compare linear and cosine schedules'],
 ['Classifier-Free Guidance','Guidance strengthens conditioning','It trades diversity for fidelity','Explain the guidance scale'],
 ['Latent Diffusion','Denoise in a compressed latent space','It is far cheaper','Describe the latent space'],
 ['Text Conditioning','Text embeddings steer the image','Prompt quality matters','Write an image prompt'],
 ['ControlNet','Add spatial constraints to generation','It enables precise control','Name a ControlNet use'],
 ['Inpainting','Fill masked regions','It edits existing images','Plan an inpainting task'],
 ['Evaluation','FID and human judgment','Metrics miss aesthetics','List generation metrics'],
 ['Safety','Deepfakes and copyright risks','Provenance matters','Name a safety control']
]),
/* ---------------- MULTIMODAL & AGENTS (10) ---------------- */
W('multimodal','Multimodal AI','multimodal','#7fa89a','Advanced','polyglot','Models that process text, images, audio and video together.',[
 ['Multimodal Basics','Modalities become embeddings in a shared space','Alignment enables cross-modal reasoning','Name three modalities'],
 ['Vision-Language Models','CLIP aligns images with text','It enables zero-shot classification','Describe contrastive alignment'],
 ['Image Captioning','Generate descriptions of images','It bridges vision and language','Write a caption prompt'],
 ['Visual Question Answering','Answer questions about an image','It requires grounding','Answer a visual question'],
 ['Document AI','Read layouts, tables and text','It combines OCR and layout','Extract a table from a document'],
 ['Audio Understanding','ASR and audio embeddings','They enable voice interfaces','Transcribe a short clip conceptually'],
 ['Speech Generation','TTS turns text into audio','Naturalness and latency matter','List TTS quality factors'],
 ['Video Understanding','Sample frames and model motion','Temporal reasoning is hard','Plan video sampling'],
 ['Fusion Strategies','Early, late and cross-modal fusion','Fusion choice affects performance','Compare fusion types'],
 ['Evaluation','Evaluate each modality separately','Failures hide in one stream','Design a multimodal eval']
]),
W('agents','Agentic AI Foundations','agent','#c9956b','Advanced','agent','Agentic AI: systems that reason, plan, use tools and remember.',[
 ['Agent Fundamentals','Perceive, reason, plan, act','Agents close the loop','Describe the agent loop'],
 ['Tool Calling','Models invoke external functions','Schemas define valid calls','Write a function schema'],
 ['ReAct','Interleave reasoning with actions','It grounds decisions in observations','Run a ReAct step'],
 ['Planning','Decompose goals into steps','Replan when the world changes','Plan a multi-step task'],
 ['Memory','Short-term and long-term memory','Summarization controls context','Design a memory store'],
 ['Reflection','Agents critique their own output','It improves complex tasks','Add a reflection loop'],
 ['Stop Conditions','Prevent runaway loops','Budgets and guards are essential','Set a step budget'],
 ['Multi-Agent','Roles, communication and coordination','Coordination failures are common','Design two agent roles'],
 ['Tool Errors','Tools fail; agents must recover','Graceful degradation matters','Handle a failed tool call'],
 ['Agent Evaluation','Measure task success and safety','Trajectory matters','Build an agent eval']
]),
W('tool-use','Agentic AI Tool Use','agent','#a488b8','Advanced','agent','Agentic AI tool use: connecting models to real APIs and code.',[
 ['Function Schemas','Describe name, arguments and types','Clear schemas reduce bad calls','Write a JSON schema'],
 ['Argument Validation','Validate before execution','Never trust generated arguments','Validate an argument set'],
 ['API Integration','Wrap APIs as tools','Latency and errors matter','Design a tool wrapper'],
 ['Code Execution','Run code for precise computation','Sandbox everything','List sandbox rules'],
 ['Retrieval Tools','Expose search as a tool','It extends knowledge','Design a search tool'],
 ['Return Format','Return compact structured results','Huge outputs break context','Shape a tool result'],
 ['Error Handling','Return actionable error messages','Agents can then retry','Write an error response'],
 ['Parallel Calls','Run independent tools together','It reduces latency','Identify parallelizable calls'],
 ['Security','Treat tool output as untrusted data','Prevent injection via results','Add an output sanitizer'],
 ['Observability','Log tool calls and results','Debugging requires traces','Design a tool log']
]),
W('evaluation','Model Evaluation','evaluation','#a488b8','Advanced','critic','Metrics, human judgment and trustworthy evaluation.',[
 ['Metrics Overview','Choose metrics that match the goal','Accuracy is rarely enough','Pick metrics for three tasks'],
 ['Imbalanced Data','PR-AUC and F1 handle rarity','Thresholds reflect costs','Evaluate a rare-class model'],
 ['Calibration','Confidence should match frequency','It affects decisions','Check calibration'],
 ['Human Evaluation','Humans catch what metrics miss','Rubrics improve consistency','Design an eval rubric'],
 ['Pairwise Comparison','Compare two outputs side by side','It is easier than absolute scoring','Run a pairwise eval'],
 ['LLM-as-Judge','Models can scale evaluation','Judges carry bias','Calibrate a judge'],
 ['Benchmarks','MMLU, HumanEval, GSM8K','They test narrow slices','Name a benchmark’s limitation'],
 ['Contamination','Training on benchmarks invalidates scores','Private sets restore trust','Detect contamination'],
 ['Regression Testing','Evals run on every change','Treat regressions as blockers','Build a regression suite'],
 ['Production Monitoring','Offline scores drift from reality','Monitor live quality','Design a quality alert']
]),
W('benchmarks','Benchmarks & Leaderboards','evaluation','#a89878','Advanced','critic','Understanding what benchmarks measure and miss.',[
 ['Benchmark Design','Tasks, metrics and protocols','Design defines what is rewarded','Design a small benchmark'],
 ['Knowledge Benchmarks','MMLU tests broad knowledge','It is multiple choice','Interpret an MMLU score'],
 ['Code Benchmarks','HumanEval tests code correctness','Unit tests define success','Pass a simple code test'],
 ['Math Benchmarks','GSM8K tests grade-school math','Reasoning matters','Solve a GSM8K-style problem'],
 ['Long Context','Needle-in-a-haystack tests retrieval','Position affects performance','Design a long-context test'],
 ['Safety Benchmarks','Measure refusal and harm','They are hard to standardize','List safety eval dimensions'],
 ['Contamination','Leakage from training data','It inflates leaderboards','Mitigate contamination'],
 ['Leaderboard Pitfalls','Rankings ignore cost and latency','Context matters','Compare two ranked models'],
 ['Custom Evals','Real tasks beat generic scores','Build from user data','Create a custom eval set'],
 ['Reporting','Report uncertainty and limits','Honest reporting builds trust','Write an eval report']
]),
/* ---------------- PRODUCTION & MLOPS (10) ---------------- */
W('mlops','MLOps','mlops','#8fae87','Expert','operator','Taking models from notebooks to reliable services.',[
 ['MLOps Basics','MLOps applies DevOps to ML','It covers code, data and models','Name the three artifacts'],
 ['Reproducibility','Pin code, data, seeds and configs','Without it nothing is auditable','Log a full experiment config'],
 ['Model Registry','Track versions, metadata and approvals','It enables rollback','Design a registry entry'],
 ['CI/CD for ML','Automate tests, training and deployment','ML pipelines need extra tests','List ML-specific CI tests'],
 ['Containers','Containers make environments consistent','They reduce it-works-here bugs','Write a simple Dockerfile concept'],
 ['Shadow Mode','Run new models alongside old ones','Compare before cutover','Plan a shadow test'],
 ['Canary Releases','Route a small share of traffic first','It limits blast radius','Choose a canary percentage'],
 ['Rollback','Always keep a path back','Version everything','Design a rollback plan'],
 ['Approval Gates','Human review before production','Governance requires gates','Set an approval rule'],
 ['Culture','MLOps is a team practice','Tooling alone is insufficient','List team responsibilities']
]),
W('pipelines','Data & ML Pipelines','mlops','#8fae87','Expert','operator','Building repeatable data and training pipelines.',[
 ['Pipeline Basics','Pipelines chain steps with dependencies','They must be rerunnable','Draw a simple DAG'],
 ['Orchestration','Schedulers manage pipeline runs','Retries and alerts matter','Name an orchestration tool'],
 ['Incremental Processing','Process only new data','It saves time and cost','Design an incremental step'],
 ['Idempotency','Reruns must not duplicate results','Idempotent steps are safe','Make a step idempotent'],
 ['Feature Pipelines','Features are computed consistently','Reuse across training and serving','Design a feature pipeline'],
 ['Data Quality Checks','Validate schema, ranges and nulls','Fail fast on bad data','Add a validation gate'],
 ['Training Pipelines','Automate train, evaluate and register','They standardize experiments','List pipeline stages'],
 ['Artifacts','Store models, metrics and logs','Artifacts enable comparison','Name key artifacts'],
 ['Failure Recovery','Pipelines fail; design for retry','Checkpoint long steps','Plan a retry strategy'],
 ['Monitoring Pipelines','Watch pipeline health and freshness','Silent failures are dangerous','Set a freshness alert']
]),
W('deployment','Model Deployment','mlops','#c98a5e','Expert','operator','Serving models through APIs, batches and edge devices.',[
 ['Serving Patterns','Online, batch and streaming','Match pattern to latency needs','Choose a serving pattern'],
 ['APIs','APIs wrap models for applications','They define the contract','Design a prediction endpoint'],
 ['Batching','Group requests for throughput','It adds latency','Choose a batch size'],
 ['Async Serving','Queues handle long jobs','They decouple clients','Design an async flow'],
 ['Blue-Green','Switch traffic between two versions','It enables instant rollback','Plan a blue-green deploy'],
 ['Load Testing','Measure behavior under load','Capacity planning needs data','Design a load test'],
 ['Timeouts','Set realistic timeouts and retries','They protect downstream systems','Choose a timeout budget'],
 ['Autoscaling','Scale with demand','Warm replicas reduce cold starts','Design an autoscaling rule'],
 ['Multi-Model Serving','Serve many models efficiently','Shared infrastructure saves cost','Plan multi-model hosting'],
 ['Deployment Checklist','Version, test, monitor, rollback','Checklists prevent mistakes','Write a deployment checklist']
]),
W('monitoring','Monitoring & Drift','mlops','#c98a8a','Expert','operator','Detecting degradation in production systems.',[
 ['What to Monitor','Inputs, outputs, latency and errors','Model quality is delayed','List monitoring signals'],
 ['Data Drift','Input distributions change','Drift precedes quality loss','Detect a shifted feature'],
 ['Concept Drift','The target relationship changes','It needs retraining','Explain concept drift'],
 ['Performance Monitoring','Labels arrive late','Proxy metrics help','Choose a proxy metric'],
 ['Outlier Detection','Flag unusual inputs','They may be errors or novelty','Detect an outlier request'],
 ['Alert Design','Alerts must be actionable','Too many alerts cause fatigue','Design a useful alert'],
 ['Dashboards','Show trends, not just snapshots','Context matters','Design a monitoring dashboard'],
 ['Logging','Log inputs, outputs and decisions','Privacy limits what you keep','Design a safe log'],
 ['Incident Response','Have a runbook for model failures','Speed reduces impact','Write a model incident runbook'],
 ['Retraining Triggers','Define when to retrain','Triggers prevent drift','Set a retraining policy']
]),
W('inference','Inference Optimization','mlops','#5b9bd5','Expert','operator','Making models fast, cheap and reliable at serving time.',[
 ['Latency Components','Network, preprocess, compute, postprocess','Profile each stage','Break down a request'],
 ['Throughput vs Latency','Batching helps throughput, hurts latency','Balance by use case','Choose a target'],
 ['Quantization','Lower precision shrinks models','It speeds inference','Compare FP32 and INT8'],
 ['KV Caching','Cache past keys and values','It accelerates generation','Explain decode caching'],
 ['Prompt Caching','Reuse shared prompt prefixes','It cuts prefill cost','Design a cache key'],
 ['Speculative Decoding','Small model drafts, large verifies','It speeds generation','Describe the draft step'],
 ['Model Cascades','Route easy cases to small models','It reduces cost','Design a cascade'],
 ['Compilation','Graph and kernel optimization','It reduces overhead','Name a compiler benefit'],
 ['Hardware','GPUs, TPUs and CPUs differ','Match model to hardware','Choose hardware for a workload'],
 ['Cost Modeling','Cost scales with tokens and time','Budget before scaling','Estimate serving cost']
]),
W('compression','Model Compression','mlops','#a488b8','Expert','operator','Shrinking models without losing too much quality.',[
 ['Why Compress','Large models cost memory and latency','Compression enables edge use','List compression goals'],
 ['Quantization','Reduce numeric precision','It trades accuracy for speed','Quantize a toy model'],
 ['Pruning','Remove unimportant weights','Structured pruning is hardware-friendly','Prune a small network'],
 ['Distillation','Train a small student on a teacher','It transfers behavior','Describe distillation loss'],
 ['Low-Rank Factorization','Approximate matrices with low rank','It reduces parameters','Factor a weight matrix'],
 ['Sparsity','Many weights can be zero','Sparse kernels exploit it','Explain structured sparsity'],
 ['Token Pruning','Drop unimportant tokens','It shortens sequences','Prune visual tokens'],
 ['Early Exit','Exit layers when confident','It saves compute','Design an exit rule'],
 ['Quality Evaluation','Measure the accuracy-cost curve','Compression must be tested','Plot a tradeoff curve'],
 ['Deployment Tradeoffs','Smaller models change behavior','Validate after compression','Plan a validation step']
]),
W('edge-ai','Edge & Mobile AI','mlops','#4fa887','Expert','operator','Running AI on phones, devices and embedded systems.',[
 ['Edge Constraints','Power, memory and heat are limited','Edge AI needs small models','List three constraints'],
 ['On-Device Inference','Run models locally','It improves privacy and latency','Name an on-device use case'],
 ['Model Size','Size drives download and memory','Compression is essential','Set a size budget'],
 ['Accelerators','NPUs and DSPs accelerate inference','They need supported operators','Choose an accelerator'],
 ['Quantization for Edge','INT8 is common on devices','It reduces memory bandwidth','Quantize for a device'],
 ['Privacy','Data stays on device','It reduces exposure','Explain the privacy benefit'],
 ['Offline Operation','No network required','It enables remote use','Design an offline feature'],
 ['Thermal Throttling','Sustained load heats devices','Performance drops over time','Plan for thermal limits'],
 ['Federated Learning','Train across devices without sharing data','It protects privacy','Describe a federated round'],
 ['Testing on Device','Emulators miss real behavior','Test on hardware','Build a device test plan']
]),
W('ai-security','AI Security','safety','#c98a8a','Expert','ethicist','Threats against AI systems and defenses.',[
 ['Threat Landscape','Attacks target data, models and APIs','Security is lifecycle-wide','List three threat types'],
 ['Prompt Injection','Malicious instructions in input','They override system prompts','Design a defense'],
 ['Data Poisoning','Bad training data corrupts models','It is hard to detect','Describe a poisoning attack'],
 ['Model Extraction','Query APIs to copy a model','Rate limits help','Explain extraction risk'],
 ['Adversarial Examples','Tiny perturbations mislead models','Robust training helps','Describe an adversarial input'],
 ['Membership Inference','Determine if data was in training','It leaks privacy','Explain the attack'],
 ['Supply Chain','Pretrained models can carry backdoors','Verify provenance','List supply-chain checks'],
 ['Output Validation','Validate before acting on outputs','Prevent unsafe actions','Add a validation layer'],
 ['Sandboxing','Isolate tools and code execution','Limit blast radius','Design a sandbox'],
 ['Incident Response','AI incidents need playbooks','Detection is harder','Write an AI incident plan']
]),
/* ---------------- RESPONSIBLE AI & FRONTIERS (10) ---------------- */
W('safety','AI Safety','safety','#c98a8a','Expert','ethicist','Keeping AI systems helpful, harmless and honest.',[
 ['Why Safety','Capability without safety is risky','Safety is an engineering discipline','Name three risks'],
 ['Alignment','Systems should follow human intent','Intent is hard to specify','Explain the alignment problem'],
 ['Harmlessness','Avoid causing harm','Harms are context-dependent','List harm categories'],
 ['Honesty','Avoid fabrication and deception','Calibration supports honesty','Check a factual claim'],
 ['Red Teaming','Adversarial probing finds failures','It is continuous','Design a red-team exercise'],
 ['Refusal','Decline unsafe requests','Over-refusal has costs','Tune a refusal boundary'],
 ['Monitoring','Watch behavior after deployment','New failures emerge','Design a safety monitor'],
 ['Incident Reporting','Share and learn from failures','Transparency improves the field','Write an incident report'],
 ['Governance','Policies and ownership matter','Safety needs accountability','Assign safety owners'],
 ['Safety Culture','Speak up about risk','Culture prevents disasters','Foster a reporting culture']
]),
W('fairness','Bias & Fairness','safety','#c98a8a','Expert','ethicist','Detecting and reducing unfair behavior.',[
 ['Sources of Bias','Data, labels and design introduce bias','Bias is not only in data','List bias sources'],
 ['Group Metrics','Measure performance by group','Aggregates hide harm','Compute a group metric'],
 ['Fairness Definitions','Definitions can conflict','Choose with stakeholders','Compare two definitions'],
 ['Equalized Odds','True and false rates match across groups','It is a formal criterion','Explain equalized odds'],
 ['Demographic Parity','Selection rates match across groups','It may ignore qualification','Compare parity and odds'],
 ['Mitigation','Pre, in and post-processing','Each stage has tradeoffs','Pick a mitigation stage'],
 ['Intersectionality','Groups overlap','Single-axis audits miss harm','Audit an intersection'],
 ['Bias in Generation','Models stereotype in outputs','Prompts and decoding matter','Find a stereotyped output'],
 ['Auditing','Regular audits catch drift','Document findings','Plan an audit'],
 ['Participation','Affected communities should be involved','They reveal blind spots','Design a participatory review']
]),
W('privacy','Privacy-Preserving AI','safety','#a488b8','Expert','ethicist','Protecting personal data in AI systems.',[
 ['Privacy Risks','Models can memorize training data','Outputs may leak secrets','Describe a leak risk'],
 ['PII Handling','Identify and remove personal data','Retention policies matter','List PII in a dataset'],
 ['Differential Privacy','Add calibrated noise to protect individuals','It gives formal guarantees','Explain the privacy budget'],
 ['Federated Learning','Train locally, aggregate centrally','Raw data stays put','Describe a federated round'],
 ['Secure Aggregation','Hide individual updates','It protects participants','Explain secure aggregation'],
 ['Anonymization','Remove or generalize identifiers','Re-identification is possible','Assess re-identification risk'],
 ['Access Control','Limit who can see data and models','Least privilege applies','Design access roles'],
 ['Logging Privacy','Logs can leak personal data','Redact and limit retention','Redact a log line'],
 ['Compliance','Regulations vary by region','Document processing','List compliance considerations'],
 ['Privacy by Design','Build privacy in from the start','Retrofitting is hard','Apply privacy by design']
]),
W('robustness','Robustness & Reliability','safety','#5b9bd5','Expert','ethicist','Building systems that fail safely under stress.',[
 ['Distribution Shift','Real data differs from training','Shift breaks assumptions','Describe a shift example'],
 ['Adversarial Robustness','Small changes can flip predictions','Robust training helps','Test a perturbed input'],
 ['Stress Testing','Probe extreme and rare cases','It finds hidden failures','Design a stress suite'],
 ['Uncertainty','Know when the model is unsure','Abstention is safer','Set an uncertainty threshold'],
 ['Fallbacks','Have a safe default behavior','Graceful degradation matters','Design a fallback'],
 ['Redundancy','Multiple signals reduce single failures','Ensembles help','Add a redundant signal'],
 ['Human Oversight','Keep humans in the loop','Escalation paths matter','Design an escalation rule'],
 ['Failure Modes','Catalog how systems can fail','Anticipate before deployment','List failure modes'],
 ['Reliability Metrics','Measure uptime and error rates','Reliability is a product feature','Define a reliability target'],
 ['Postmortems','Learn from production failures','Blameless culture helps','Write a postmortem outline']
]),
W('governance','AI Governance','safety','#a89878','Expert','ethicist','Policies, documentation and accountability for AI.',[
 ['Why Governance','AI needs oversight and ownership','Governance reduces risk','Name governance goals'],
 ['Model Cards','Document intended use and limits','They support responsible use','Write a model card'],
 ['Data Cards','Document dataset provenance','They reveal bias and scope','Write a data card'],
 ['Risk Assessment','Classify systems by risk','Higher risk needs more controls','Assess a system’s risk'],
 ['Approval Workflows','Require review before release','Gates prevent harm','Design an approval flow'],
 ['Audits','Independent review builds trust','Audits need evidence','Plan an audit trail'],
 ['Regulation','Laws vary by region and sector','Stay current','List relevant regulations'],
 ['Accountability','Assign a responsible owner','Someone must answer','Assign ownership'],
 ['Transparency','Explain systems to affected people','Disclosure builds trust','Write a transparency note'],
 ['Lifecycle Governance','Govern from idea to retirement','Retirement matters too','Plan model retirement']
]),
W('frontiers','AI Frontiers','frontiers','#b89ac0','Expert','visionary','Emerging architectures and the future of AI.',[
 ['Emerging Architectures','State spaces and mixture-of-experts','Efficiency drives design','Name a new architecture'],
 ['Reasoning Models','Test-time compute and search','They trade cost for accuracy','Explain test-time scaling'],
 ['AI for Science','Protein, materials and discovery','Constraints from physics matter','Name a scientific use'],
 ['Embodied AI','Robots, world models and simulation','Sim-to-real is hard','Explain the sim-to-real gap'],
 ['World Models','Predict consequences of actions','They enable planning','Describe a world model'],
 ['Continual Learning','Learn without forgetting','It remains unsolved','Explain catastrophic forgetting'],
 [' neuromorphic','Brain-inspired computing','It promises efficiency','Describe the idea'],
 ['AGI Debate','Definitions and timelines vary','Be skeptical of claims','List reasons for uncertainty'],
 ['Capability & Responsibility','Both must advance together','Speed without care is risky','State the balance'],
 ['Future Skills','Adaptability and judgment matter','Keep learning','Plan your next skill']
]),
W('research','Research & Practice','research','#d6a854','Expert','researcher','Reading papers, designing experiments and sharing work.',[
 ['Reading Papers','Abstract, method, results, ablations','Read critically','Summarize a paper'],
 ['Claims & Evidence','Separate claims from support','Correlation is not proof','Evaluate a claim'],
 ['Baselines','Strong baselines frame progress','Weak baselines inflate results','Choose a baseline'],
 ['Ablations','Remove one component at a time','They reveal what matters','Design an ablation'],
 ['Experiment Design','Hypotheses, controls and metrics','Design before running','Plan an experiment'],
 ['Statistical Rigor','Report variance and uncertainty','One run is not enough','Run multiple seeds'],
 ['Reproducibility','Log seeds, configs and versions','Reproduce your own work','Build a repro checklist'],
 ['Writing','Lead with the result','State limitations honestly','Write a short results section'],
 ['Visualization','Show evidence clearly','Avoid misleading charts','Design an honest chart'],
 ['Portfolio','Ship projects with evaluation','Show tradeoffs and decisions','Plan a portfolio project']
]),
W('cert-prep','Certification Lab','award','#d6a854','Expert','certlab','Cross-cutting practice for AI certification exams.',[
 ['Exam Mindset','Understand objectives, not trivia','Exams test judgment','Map objectives to worlds'],
 ['Scenario Questions','Realistic situations test decisions','Read constraints carefully','Solve a scenario question'],
 ['Tradeoff Reasoning','Cost, quality, latency and risk','Most answers are tradeoffs','Compare two design choices'],
 ['Architecture Decisions','Scope, design and scale systems','Requirements drive architecture','Sketch a solution'],
 ['Security & Governance','Safety appears in every exam','Know the controls','List key controls'],
 ['Cost & Scale','Estimate tokens, latency and spend','Budgets are exam topics','Estimate a monthly cost'],
 ['Troubleshooting','Diagnose failing systems','Follow evidence','Debug a scenario'],
 ['Documentation','Model cards and eval reports','Evidence matters','Draft a model card'],
 ['Practice exams','Timed practice builds recall','Review mistakes deeply','Take a practice set'],
 ['Final Review','Revisit weak areas systematically','Spaced repetition helps','Plan a review schedule']
])
];

/* ---------------- CERTIFICATION PATHS ---------------- */
/* Compact specialization builder: titles are expanded into full lesson topics */
function WT(id, name, icon, color, tier, desc, titles) {
  var conceptFns = [
    function (t) { return t + ' is a core technique within ' + name + '.'; },
    function (t) { return t + ' shapes how ' + name.toLowerCase() + ' systems are designed and judged.'; },
    function (t) { return t + ' connects technical choices to practical outcomes in ' + name.toLowerCase() + '.'; },
    function (t) { return t + ' is a decision point that separates reliable and fragile solutions.'; }
  ];
  var topics = titles.map(function (t, i) {
    return [
      t,
      conceptFns[i % 4](t),
      'Understanding ' + t.toLowerCase() + ' strengthens your ability to design reliable ' + name.toLowerCase() + ' systems.',
      'Apply ' + t.toLowerCase() + ' to a realistic scenario and review the tradeoffs.'
    ];
  });
  return W(id, name, icon, color, tier, 'wb_' + id, desc, topics);
}

SYN_WORLDS = SYN_WORLDS.concat([
WT('ai-knowledge','AI for Knowledge Work','book','#b8a06c','Foundation','Use AI to research, write and reason more effectively.',[
 'Research Workflows','Source Evaluation','Note Systems','Writing Assistance','Synthesis Methods','Decision Memos','Knowledge Capture','Personal AI Stack','Verification Habits','Continuous Learning']),
WT('ai-leadership','AI Leadership','trophy','#a488b8','Intermediate','Lead teams that build and govern AI systems.',[
 'AI Strategy','Team Structures','Hiring for AI','Capability Building','Portfolio Management','Ethical Culture','Decision Rights','Communication','Vendor Strategy','Leading Through Change']),
WT('ai-project','AI Project Management','target','#8fae87','Intermediate','Plan and deliver AI projects with uncertainty.',[
 'Project Framing','Feasibility Studies','Data Readiness','Milestone Design','Risk Registers','Experiment Backlog','Resource Planning','Timeline buffers','Stakeholder Reviews','Project Closure']),
WT('ai-ethics-law','AI Ethics & Law','safety','#c98a8a','Advanced','Understand legal and ethical duties around AI.',[
 'Legal Foundations','Regulatory Landscape','Liability Models','Intellectual Property','Data Rights','Consumer Protection','Employment Impacts','Documentation Duties','Cross Border Rules','Compliance Programs']),
WT('ai-audit','Responsible AI Auditing','shield','#c98a8a','Advanced','Audit AI systems for fairness, safety and compliance.',[
 'Audit Planning','Evidence Collection','Bias Testing','Privacy Review','Security Review','Documentation Review','Finding Classification','Remediation Plans','Audit Reporting','Follow up Verification']),
WT('ai-risk','AI Risk Management','shield','#cc6b6b','Advanced','Identify and control risk across the AI lifecycle.',[
 'Risk Taxonomy','Threat Modeling','Impact Analysis','Control Selection','Risk Registers','Monitoring Controls','Risk Appetite','Incident Planning','Residual Risk','Reporting to Leadership']),
WT('prompt-advanced','Advanced Prompt Patterns','prompt','#7fa89a','Advanced','Master reusable, reliable prompt patterns.',[
 'Pattern Libraries','Role Prompting','Decomposition Prompts','Reflection Prompts','Ensemble Prompting','Prompt Chains','Template Design','Variable Control','Prompt Regression','Pattern Selection']),
WT('context-engineering','Context Engineering','rag','#a89878','Advanced','Design the information environment around a model.',[
 'Context Budgeting','Information Ordering','Chunk Selection','Relevance Filtering','Compression','Memory Windows','Instruction Hierarchy','Context Testing','Retrieval Budget','Context Observability']),
WT('llm-eval','LLM Evaluation Deep Dive','evaluation','#a488b8','Advanced','Evaluate language systems with rigor.',[
 'Task Taxonomy','Eval Set Design','Rubric Construction','Pairwise Judging','Judge Calibration','Error Analysis','Cost Aware Evaluation','Regression Suites','Online Evaluation','Eval Reporting']),
WT('data-governance','Data Governance','data','#b8a06c','Intermediate','Govern data as a strategic, trusted asset.',[
 'Data Ownership','Stewardship','Data Quality Standards','Access Policies','Lineage Tracking','Retention Rules','Data Catalogs','Policy Enforcement','Audit Trails','Governance Culture']),
WT('knowledge-graphs','Knowledge Graphs','math','#c9956b','Advanced','Represent entities and relationships as graph data.',[
 'Graph Basics','Entity Modeling','Relation Design','Triplestores','Graph Queries','Ontology Design','Graph Embeddings','Entity Resolution','Graph RAG','Graph Evaluation']),
WT('gnn','Graph Neural Networks','neural','#a488b8','Expert','Learn from relational and graph-structured data.',[
 'Message Passing','Node Embeddings','Graph Convolution','Graph Attention','Pooling','Inductive Learning','Temporal Graphs','Link Prediction','Graph Classification','Scaling GNNs']),
WT('time-series','Time Series Forecasting','ml','#5b9bd5','Intermediate','Model data that changes over time.',[
 'Series Basics','Trend and Seasonality','Stationarity','Lag Features','Rolling Windows','ARIMA Concepts','Tree Based Forecasting','Deep Forecasting','Forecast Evaluation','Backtesting']),
WT('anomaly','Anomaly Detection','vision','#c98a8a','Intermediate','Find rare, suspicious or novel events.',[
 'Anomaly Types','Statistical Methods','Distance Methods','Isolation Forest','Autoencoders','Time Series Anomalies','Threshold Tuning','Precision Recall','Human Review','Alert Design']),
WT('recommenders','Recommendation Systems','ml','#a89878','Advanced','Build systems that rank what users should see.',[
 'Recommendation Basics','Collaborative Filtering','Content Based Methods','Hybrid Systems','Embedding Retrieval','Ranking Models','Cold Start','Feedback Loops','Diversity and Fairness','Offline and Online Tests']),
WT('search-ranking','Search & Ranking','rag','#5b9bd5','Advanced','Design relevant, trustworthy search experiences.',[
 'Query Understanding','Inverted Indexes','BM25','Dense Retrieval','Learning to Rank','Reranking','Query Expansion','Freshness','Relevance Evaluation','Search Analytics']),
WT('personalization','Personalization Systems','brain','#b891a8','Advanced','Adapt experiences to individual users responsibly.',[
 'User Modeling','Preference Learning','Segment Design','Session Context','Adaptive Interfaces','Privacy Boundaries','Recommendation Ethics','Experiment Design','Feedback Loops','Personalization Metrics']),
WT('experimentation','Experimentation Platforms','target','#8fae87','Advanced','Run trustworthy experiments at scale.',[
 'Experiment Design','Randomization','Guardrail Metrics','Sample Size','A/B Testing','Multi Armed Bandits','Interference Effects','Data Quality Checks','Decision Rules','Experiment Culture']),
WT('causal','Causal Inference','math','#c9956b','Expert','Move beyond correlation to causal reasoning.',[
 'Causal Questions','Potential Outcomes','Randomized Trials','Observational Studies','Confounding','Instrumental Variables','Difference in Differences','Causal Graphs','Sensitivity Analysis','Policy Evaluation']),
WT('feature-ops','Feature Operations','data','#cc8f5e','Advanced','Operationalize features across teams and systems.',[
 'Feature Lifecycle','Feature Contracts','Reuse Strategy','Computation Engines','Online Features','Point in Time Joins','Feature Testing','Cost Monitoring','Deprecation','Documentation']),
WT('model-registry','Model Registries','mlops','#8fae87','Advanced','Track model versions, metadata and approvals.',[
 'Registry Basics','Versioning Schemes','Metadata Standards','Lineage Tracking','Stage Transitions','Approval Workflows','Artifact Storage','Rollback Strategy','Discovery and Search','Registry Governance']),
WT('containers','Container Orchestration','mlops','#5b9bd5','Advanced','Deploy AI workloads with containers and schedulers.',[
 'Container Basics','Image Building','Resource Requests','GPU Scheduling','Scaling Policies','Health Checks','Secrets Management','Cluster Upgrades','Observability','Cost Controls']),
WT('cloud-aws','ML on AWS','mlops','#e0a444','Advanced','Design ML systems using AWS services.',[
 'AWS ML Landscape','Storage Services','Compute Options','Training Jobs','Model Hosting','Pipelines','Feature Store Options','Monitoring Tools','Security Controls','Cost Management']),
WT('cloud-gcp','ML on GCP','mlops','#5b9bd5','Advanced','Design ML systems using Google Cloud.',[
 'GCP ML Landscape','Cloud Storage','Vertex AI','Training Pipelines','Model Serving','Feature Store','Data Processing','IAM Basics','Monitoring','Cost Controls']),
WT('cloud-azure','ML on Azure','mlops','#4fa887','Advanced','Design ML systems using Microsoft Azure.',[
 'Azure ML Landscape','Storage Accounts','Compute Targets','Pipelines','Model Registry','Online Endpoints','Batch Endpoints','Identity and Access','Monitoring','Cost Governance']),
WT('distributed-training','Distributed Training','deep','#b891a8','Expert','Train large models across many accelerators.',[
 'Parallelism Basics','Data Parallelism','Tensor Parallelism','Pipeline Parallelism','ZeRO Concepts','Communication Overhead','Checkpointing','Fault Tolerance','Scaling Efficiency','Cost Modeling']),
WT('federated','Federated Learning','privacy','#a488b8','Expert','Train collaboratively without centralizing raw data.',[
 'Federated Basics','Client Selection','Local Training','Aggregation','Secure Aggregation','Differential Privacy','Communication Rounds','Device Heterogeneity','Poisoning Risks','Evaluation Strategies']),
WT('privacy-engineering','Privacy Engineering','shield','#a488b8','Expert','Engineer systems that protect personal data.',[
 'Data Minimization','Purpose Limitation','Anonymization','Differential Privacy','Private Retrieval','Access Controls','Audit Logging','Retention Design','Privacy Testing','Privacy by Design']),
WT('security-testing','AI Security Testing','safety','#cc6b6b','Expert','Test AI systems against real adversarial threats.',[
 'Threat Modeling','Attack Surfaces','Prompt Injection Tests','Data Poisoning Tests','Extraction Tests','Membership Inference','Tool Abuse','Red Team Exercises','Finding Severity','Remediation Tracking']),
WT('adversarial-ml','Adversarial Machine Learning','shield','#cc6b6b','Expert','Understand and defend against adversarial inputs.',[
 'Adversarial Examples','Attack Goals','White Box Attacks','Black Box Attacks','Robust Training','Certified Defenses','Transferability','Detection Methods','Tradeoffs','Evaluating Robustness']),
WT('monitoring-advanced','Advanced Model Monitoring','mlops','#c98a8a','Expert','Build mature observability for production AI.',[
 'Signal Design','Data Drift Detection','Concept Drift','Embedding Drift','Performance Proxies','Calibration Monitoring','Alert Tuning','Dashboards','Incident Correlation','Continuous Improvement']),
WT('observability','AI Observability','mlops','#5b9bd5','Expert','Trace behavior across complex AI pipelines.',[
 'Logs and Traces','Span Design','Request Lifecycles','Tool Call Tracing','Prompt Tracing','Cost Attribution','Latency Analysis','Error Budgets','Trace Sampling','Observability Culture']),
WT('incident-response','AI Incident Response','safety','#cc6b6b','Expert','Respond quickly and safely when AI systems fail.',[
 'Incident Types','Detection Signals','Severity Levels','Response Teams','Containment','Rollback Actions','Communication','Root Cause Analysis','Postmortems','Prevention']),
WT('cost-optimization','AI Cost Optimization','math','#e0a444','Expert','Reduce spend without sacrificing quality.',[
 'Cost Mapping','Token Economics','Caching Strategies','Model Cascades','Batching','Hardware Selection','Autoscaling','Budget Alerts','Cost Attribution','Optimization Tradeoffs']),
WT('sustainability','Sustainable AI','brain','#4fa887','Expert','Reduce the environmental impact of AI systems.',[
 'Energy Footprint','Carbon Accounting','Efficient Models','Hardware Choices','Training Schedules','Inference Efficiency','Measurement Tools','Reporting','Tradeoffs','Sustainable Practices']),
WT('hci','Human AI Interaction','brain','#b891a8','Intermediate','Design interactions people understand and trust.',[
 'User Mental Models','Trust Calibration','Explanation Design','Uncertainty Display','Error Communication','Control and Agency','Feedback Mechanisms','Interaction Patterns','Accessibility','Evaluation with Users']),
WT('ai-ux','UX for AI Products','prompt','#b891a8','Intermediate','Create usable interfaces around intelligent behavior.',[
 'AI UX Patterns','Progressive Disclosure','Suggestion Design','Conversational UI','Onboarding','Loading and Latency','Confidence Cues','Error Recovery','User Testing','Design Systems']),
WT('accessibility','Accessible AI','safety','#4fa887','Intermediate','Make AI systems usable by everyone.',[
 'Accessibility Basics','Inclusive Design','Screen Readers','Captioning','Alternative Inputs','Cognitive Load','Bias in Access','Standards Compliance','Testing with Users','Inclusive Evaluation']),
WT('multilingual','Multilingual AI','language','#b891a8','Advanced','Build AI that works across languages.',[
 'Language Coverage','Tokenization Differences','Translation Pipelines','Cross Lingual Embeddings','Language Identification','Code Switching','Evaluation Sets','Cultural Context','Low Resource Challenges','Deployment Considerations']),
WT('low-resource','Low Resource NLP','language','#b8a06c','Expert','Work with languages and domains that lack data.',[
 'Resource Challenges','Data Collection','Transfer Learning','Multilingual Models','Data Augmentation','Annotation Strategies','Domain Adaptation','Evaluation Design','Community Partnership','Ethical Considerations']),
WT('asr-advanced','Speech Recognition Advanced','language','#5b9bd5','Advanced','Improve ASR in difficult real-world conditions.',[
 'Acoustic Features','Spectrograms','ASR Architectures','Language Models','Noise Robustness','Accent Adaptation','Streaming Recognition','Speaker Diarization','Evaluation Metrics','Error Analysis']),
WT('music-ai','Music & Audio Generation','language','#c084fc','Advanced','Generate and edit music and sound with AI.',[
 'Audio Representations','Symbolic Music','Waveform Models','Diffusion for Audio','Conditioning','Tempo and Structure','Instrument Control','Editing Tools','Copyright Issues','Evaluation']),
WT('creative-ai','Creative AI Studio','llm','#c084fc','Advanced','Use generative tools across creative workflows.',[
 'Creative Briefs','Ideation','Style Control','Asset Generation','Iterative Editing','Consistency','Collaboration','Copyright and Provenance','Workflow Design','Portfolio Development']),
WT('game-ai','Game AI','frontiers','#c9956b','Advanced','Build intelligent behavior in games and simulations.',[
 'Game Agents','Search and Planning','Reinforcement Learning','Behavior Trees','Procedural Content','Opponent Modeling','Simulation Environments','Reward Design','Evaluation','Player Experience']),
WT('simulation','Simulation for AI','frontiers','#b89ac0','Expert','Use simulated worlds to train and test AI.',[
 'Simulation Basics','Environment Design','Domain Randomization','Physics Models','Sensor Noise','Scenario Generation','Sim to Real Transfer','Safety Testing','Scale and Cost','Validation']),
WT('robotics-perception','Robotics Perception','vision','#7fa89a','Expert','Give robots reliable understanding of the physical world.',[
 'Sensor Fusion','Camera Models','Depth Estimation','Point Clouds','SLAM Basics','Object Recognition','Pose Estimation','Calibration','Robustness','Evaluation']),
WT('autonomous','Autonomous Systems','frontiers','#c98a8a','Expert','Design systems that perceive, decide and act safely.',[
 'Autonomy Stack','Perception Pipelines','Decision Making','Motion Planning','Control Basics','Safety Envelopes','Sensor Redundancy','Human Override','Testing','Regulatory Context']),
WT('health-ai','AI for Healthcare','safety','#4fa887','Expert','Apply AI to clinical and health system problems.',[
 'Clinical Workflows','Medical Imaging','Clinical NLP','Predictive Risk','Patient Privacy','Clinical Validation','Bias in Care','Regulatory Pathways','Human Oversight','Deployment Challenges']),
WT('finance-ai','AI for Finance','ml','#e0a444','Expert','Use AI responsibly in financial systems.',[
 'Financial Data','Fraud Detection','Credit Risk','Algorithmic Trading','Market Forecasting','Document Analysis','Regulatory Compliance','Model Risk','Explainability','Operational Controls'])
]);

var SYN_CERTS = [
  { id:'ccao-f', code:'CCAO-F', name:'Claude Certified Associate – Foundations', audience:'Business & knowledge work', level:'Foundations', color:'#d6a854', worlds:['foundations','prompt-eng','reasoning','llm','evaluation','safety','governance','cert-prep'], desc:'Use AI effectively for everyday business and knowledge work.' },
  { id:'ccdv-f', code:'CCDV-F', name:'Claude Certified Developer – Foundations', audience:'Building applications & agents', level:'Foundations', color:'#4fa887', worlds:['prompt-eng','tool-use','agents','rag','vector-db','llm','mlops','cert-prep'], desc:'Build applications and agents with Claude APIs, SDKs and Claude Code.' },
  { id:'agentic-ai', code:'AGENTIC', name:'Agentic AI Practitioner', audience:'Autonomous AI systems', level:'Foundations', color:'#c9956b', worlds:['agents','tool-use','prompt-eng','llm','rag','evaluation','safety','cert-prep'], desc:'Design, build and evaluate agentic AI systems that plan and act.' },
  { id:'ccar-f', code:'CCAR-F', name:'Claude Certified Architect – Foundations', audience:'Scoping & designing production solutions', level:'Foundations', color:'#5b9bd5', worlds:['llm','rag','evaluation','deployment','monitoring','safety','governance','cert-prep'], desc:'Scope and design initial production Claude solutions.' },
  { id:'ccar-p', code:'CCAR-P', name:'Claude Certified Architect – Professional', audience:'Enterprise architecture & governance', level:'Professional', color:'#b891a8', worlds:['mlops','inference','compression','ai-security','governance','evaluation','benchmarks','cert-prep'], desc:'Large-scale enterprise architecture, governance and operations.' },
  { id:'aws-mla', code:'AWS MLA', name:'AWS Certified Machine Learning – Specialty', audience:'Cloud ML engineering', level:'Professional', color:'#e0a444', worlds:['machine-learning','data-engineering','feature-engineering','mlops','deployment','monitoring','safety','cert-prep'], desc:'Design and operationalize ML on AWS.' },
  { id:'gcp-pmle', code:'GCP PMLE', name:'Google Professional Machine Learning Engineer', audience:'Google Cloud ML', level:'Professional', color:'#5b9bd5', worlds:['machine-learning','deep-learning','mlops','pipelines','evaluation','deployment','monitoring','cert-prep'], desc:'Build and scale ML solutions on Google Cloud.' },
  { id:'azure-ai', code:'AZ-900 AI', name:'Microsoft Azure AI Fundamentals', audience:'Azure AI services', level:'Foundations', color:'#4fa887', worlds:['foundations','computer-vision','nlp','llm','safety','governance','cert-prep'], desc:'Understand Azure AI services and core AI concepts.' },
  { id:'nvidia-dli', code:'NVIDIA DLI', name:'NVIDIA Deep Learning Institute', audience:'GPU & deep learning', level:'Professional', color:'#8fae87', worlds:['deep-learning','cnn','sequence-models','transformers','inference','compression','edge-ai','cert-prep'], desc:'Hands-on GPU-accelerated deep learning.' },
  { id:'mlops-eng', code:'MLOPS', name:'MLOps Engineering Certification', audience:'Production ML operations', level:'Professional', color:'#c98a5e', worlds:['mlops','pipelines','deployment','monitoring','inference','ai-security','governance','cert-prep'], desc:'Operate reliable, secure ML systems in production.' },
  { id:'ai-ethics', code:'AI ETHICS', name:'Responsible AI & Governance', audience:'Risk, policy & compliance', level:'Professional', color:'#c98a8a', worlds:['safety','fairness','privacy','robustness','governance','ai-security','evaluation','cert-prep'], desc:'Govern AI systems responsibly and defensibly.' },
  { id:'llm-eng', code:'LLM ENG', name:'LLM Engineering Professional', audience:'LLM systems & agents', level:'Professional', color:'#9b7fc4', worlds:['llm','pretraining','fine-tuning','rag','agents','evaluation','inference','cert-prep'], desc:'Build, fine-tune and evaluate LLM systems.' },
  { id:'cv-eng', code:'CV ENG', name:'Computer Vision Engineering', audience:'Vision systems', level:'Professional', color:'#7fa89a', worlds:['computer-vision','cnn','multimodal','edge-ai','inference','evaluation','deployment','cert-prep'], desc:'Build production vision and multimodal systems.' }
];

/* Plan assignment: 40 free worlds, 35 Pro worlds, 25 Master worlds */
function synPlanForIndex(i) { return i < 40 ? 'free' : i < 75 ? 'pro' : 'master'; }
SYN_WORLDS.forEach(function (w, i) { w.plan = synPlanForIndex(i); });

/* Certification access tiers */
var SYN_CERT_PLANS = {
  'ccao-f':'free','ccdv-f':'free','azure-ai':'free','agentic-ai':'free',
  'ccar-f':'pro','ccar-p':'pro','aws-mla':'pro','gcp-pmle':'pro','mlops-eng':'pro',
  'nvidia-dli':'master','ai-ethics':'master','llm-eng':'master','cv-eng':'master'
};
SYN_CERTS.forEach(function (c) { c.plan = SYN_CERT_PLANS[c.id] || 'free'; });

/* 100 badges: 40 free, 35 Pro, 25 Master */
var SYN_BADGES = [
  { id:'genesis', icon:'star', name:'Genesis', desc:'Begin your AI journey', plan:'free', rule:{type:'lesson',value:1} },
  { id:'first', icon:'foundation', name:'First Steps', desc:'Complete your first lesson', plan:'free', rule:{type:'lesson',value:1} },
  { id:'curious', icon:'rag', name:'Curious Mind', desc:'Complete 5 lessons', plan:'free', rule:{type:'lesson',value:5} },
  { id:'scholar', icon:'book', name:'Scholar', desc:'Complete 15 lessons', plan:'free', rule:{type:'lesson',value:15} },
  { id:'centurion', icon:'award', name:'Centurion', desc:'Complete 50 lessons', plan:'free', rule:{type:'lesson',value:50} },
  { id:'veteran', icon:'medal', name:'Veteran', desc:'Complete 100 lessons', plan:'free', rule:{type:'lesson',value:100} },
  { id:'elite', icon:'award', name:'Elite', desc:'Complete 250 lessons', plan:'free', rule:{type:'lesson',value:250} },
  { id:'master', icon:'trophy', name:'AI Master', desc:'Complete all 1000 lessons', plan:'free', rule:{type:'lesson',value:1000} },
  { id:'streak', icon:'flame', name:'On Fire', desc:'Reach a 7-day streak', plan:'free', rule:{type:'manual'} },
  { id:'perfect', icon:'target', name:'Sharpshooter', desc:'Score full marks on a challenge', plan:'free', rule:{type:'score',value:4} },
  { id:'explorer', icon:'compass', name:'Explorer', desc:'Finish any world', plan:'free', rule:{type:'anyWorld'} },
  { id:'speed', icon:'bolt', name:'Quick Learner', desc:'Earn 2000 XP', plan:'free', rule:{type:'xp',value:2000} },
  { id:'legend', icon:'trophy', name:'Legend', desc:'Earn 10000 XP', plan:'free', rule:{type:'xp',value:10000} },
  { id:'mathematician', icon:'math', name:'Mathematician', desc:'Finish Mathematics for AI', plan:'free', rule:{type:'world',world:'math'} },
  { id:'architect', icon:'foundation', name:'Architect', desc:'Finish Transformers', plan:'free', rule:{type:'world',world:'transformers'} },
  { id:'pro', icon:'award', name:'Pro Member', desc:'Upgrade to the Pro plan', plan:'pro', rule:{type:'plan',value:'pro'} },
  { id:'thinker', icon:'brain', name:'Deep Thinker', desc:'Finish Neural Networks', plan:'pro', rule:{type:'world',world:'neural-nets'} },
  { id:'coder', icon:'deep', name:'Deep Coder', desc:'Finish Deep Learning', plan:'pro', rule:{type:'world',world:'deep-learning'} },
  { id:'seer', icon:'vision', name:'Seer', desc:'Finish Computer Vision', plan:'pro', rule:{type:'world',world:'computer-vision'} },
  { id:'linguist', icon:'book', name:'Linguist', desc:'Finish Natural Language', plan:'pro', rule:{type:'world',world:'nlp'} },
  { id:'promptmaster', icon:'prompt', name:'Prompt Master', desc:'Finish Prompt Engineering', plan:'pro', rule:{type:'world',world:'prompt-eng'} },
  { id:'retriever', icon:'rag', name:'Retriever', desc:'Finish RAG & Retrieval', plan:'pro', rule:{type:'world',world:'rag'} },
  { id:'tuner', icon:'tuning', name:'Tuner', desc:'Finish Fine-Tuning', plan:'pro', rule:{type:'world',world:'fine-tuning'} },
  { id:'agent', icon:'agent', name:'Agent Builder', desc:'Finish Agentic AI Foundations', plan:'pro', rule:{type:'world',world:'agents'} },
  { id:'polyglot', icon:'multimodal', name:'Polyglot', desc:'Finish Multimodal AI', plan:'pro', rule:{type:'world',world:'multimodal'} },
  { id:'critic', icon:'evaluation', name:'Critic', desc:'Finish Model Evaluation', plan:'master', rule:{type:'world',world:'evaluation'} },
  { id:'operator', icon:'mlops', name:'Operator', desc:'Finish MLOps & Production', plan:'master', rule:{type:'world',world:'mlops'} },
  { id:'ethicist', icon:'safety', name:'Ethicist', desc:'Finish AI Safety & Ethics', plan:'master', rule:{type:'world',world:'safety'} },
  { id:'visionary', icon:'frontiers', name:'Visionary', desc:'Finish AI Frontiers', plan:'master', rule:{type:'world',world:'frontiers'} },
  { id:'researcher', icon:'research', name:'Researcher', desc:'Finish Research & Practice', plan:'master', rule:{type:'world',world:'research'} },
  { id:'llm', icon:'llm', name:'LLM Scholar', desc:'Finish Large Language Models', plan:'master', rule:{type:'world',world:'llm'} }
];
var BADGE_ICONS = ['award','brain','compass','target','shield','bolt','book','math','vision','mlops','trophy','star'];
function addWorldBadges(from, to, count, plan) {
  var picked = 0;
  for (var i = from; i < to && picked < count; i++) {
    var w = SYN_WORLDS[i];
    if (!w || w.badge === 'genesis') continue;
    SYN_BADGES.push({
      id: 'wb_' + w.id,
      icon: BADGE_ICONS[picked % BADGE_ICONS.length],
      name: w.name + ' Scholar',
      desc: 'Finish ' + w.name,
      plan: plan,
      rule: { type:'world', world:w.id }
    });
    picked++;
  }
}
addWorldBadges(0, 40, 25, 'free');
addWorldBadges(40, 75, 25, 'pro');
addWorldBadges(75, 100, 19, 'master');

window.SYNAPSE_CURRICULUM = SYN_WORLDS;
window.SYNAPSE_CERTS = SYN_CERTS;
window.SYNAPSE_BADGES = SYN_BADGES;
window.SYNAPSE_GAME_TYPES = SYN_GAME;
