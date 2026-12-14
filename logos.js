/* ============================================================
   Synapse Logo Library
   Hand-drawn SVG marks for concepts, tools and certification
   vendors. Every mark is currentColor so it adapts to themes.
   ============================================================ */

var SHIELD_PATH = 'M24 4 8 9.5V24c0 10.5 6.8 17.8 16 21.5 9.2-3.7 16-11 16-21.5V9.5L24 4z';

function lgUse(id) {
  return '<svg class="lg" aria-hidden="true"><use href="#' + id + '"></use></svg>';
}
function lgDraw(inner) {
  return '<svg class="lg" viewBox="0 0 48 48" aria-hidden="true">' + inner + '</svg>';
}

/* Radial starburst mark (Claude-style) */
function claudeMark() {
  var p = '';
  for (var a = 0; a < 8; a++) {
    var ang = a * 45 * Math.PI / 180;
    var dx = Math.sin(ang), dy = -Math.cos(ang);
    var px = -dy, py = dx;
    var len = (a % 2) ? 14.5 : 19;
    var tipX = 24 + dx * len, tipY = 24 + dy * len;
    var b1x = 24 + dx * 4 + px * 2.3, b1y = 24 + dy * 4 + py * 2.3;
    var b2x = 24 + dx * 4 - px * 2.3, b2y = 24 + dy * 4 - py * 2.3;
    p += 'M' + tipX.toFixed(1) + ' ' + tipY.toFixed(1) +
         'L' + b1x.toFixed(1) + ' ' + b1y.toFixed(1) +
         'L' + b2x.toFixed(1) + ' ' + b2y.toFixed(1) + 'Z';
  }
  return p;
}

/* key: { label, tags (regex on lowercased text), art } */
var SYN_LOGOS = {

  /* ---- Certification vendors (checked first) ---- */
  claude:    { label:'Claude', tags:/claude|anthropic/,
    art: lgDraw('<path d="' + claudeMark() + '" fill="currentColor"/>') },
  comptia:   { label:'CompTIA', tags:/comptia|sec\+|network\+|linux\+|a\+\scert/,
    art: lgDraw('<path d="' + SHIELD_PATH + '" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><text x="24" y="31" text-anchor="middle" font-size="13.5" font-weight="800" font-family="Inter,sans-serif" fill="currentColor">A+</text>') },
  cissp:     { label:'CISSP', tags:/\bcissp\b/,
    art: lgDraw('<path d="' + SHIELD_PATH + '" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><circle cx="24" cy="21" r="4.2" fill="currentColor"/><path d="M24 25.5v6.5" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>') },
  isc2:      { label:'ISC2', tags:/isc.?2|certified information systems/,
    art: lgDraw('<path d="' + SHIELD_PATH + '" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><text x="24" y="30" text-anchor="middle" font-size="10.5" font-weight="800" font-family="Inter,sans-serif" fill="currentColor">ISC2</text>') },
  ceh:       { label:'CEH', tags:/\bceh\b|certified ethical hacker/,
    art: lgDraw('<path d="' + SHIELD_PATH + '" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><ellipse cx="24" cy="26" rx="4.5" ry="6" fill="currentColor"/><path d="M24 17.5v3M18.5 22.5l-4-3M29.5 22.5l4-3M17.5 28h-4M30.5 28h4M18.5 33l-3 3M29.5 33l3 3M20.5 15.5 18 13M27.5 15.5 30 13" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>') },
  oscp:      { label:'OSCP', tags:/\boscp\b|offensive security|offsec/,
    art: lgDraw('<path d="' + SHIELD_PATH + '" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><path d="M17 21.5 22.5 26.5 17 31.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M25.5 32h7.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>') },
  nist:      { label:'NIST', tags:/nist|iso ?27001|gdpr|hipaa|pci[- ]?dss|framework/,
    art: lgDraw('<circle cx="24" cy="24" r="18.5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15.5 31c1.5-9.5 15.5-9.5 17 0" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M18.5 35c1-6.5 9-6.5 10 0" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="20" r="2.8" fill="currentColor"/>') },

  /* ---- Cloud & DevOps ---- */
  aws:       { label:'AWS', tags:/\baws\b|amazon|ec2|\bs3\b|lambda\b|cloudwatch|dynamodb|cloudfront|\beks\b|aws/,
    art: lgDraw('<text x="24" y="22" text-anchor="middle" font-size="15" font-weight="800" letter-spacing="0.5" font-family="Inter,sans-serif" fill="currentColor">aws</text><path d="M6 27.5c10 9 26 10 35 1.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="m35.5 25 7.5 4-6.5 4.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>') },
  azure:     { label:'Azure', tags:/\bazure\b|microsoft/,
    art: lgDraw('<path fill-rule="evenodd" d="M24 5 3 42h15l3-6.5L24 42l3-6.5L30 42h15L24 5zm0 16.5L17 34.5h14L24 21.5z" fill="currentColor"/>') },
  gcp:       { label:'Google Cloud', tags:/\bgcp\b|google cloud|google/,
    art: lgDraw('<path d="M36.7 15.1A15.5 15.5 0 1 0 39 28L39 24.5 26.5 24.5" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>') },
  kubernetes:{ label:'Kubernetes', tags:/\bk8s\b|kubernetes|\bcka\b|\bckad\b|kcna|helm\b/,
    art: lgDraw('<path d="M24 4 39.6 11.5 43.5 28.5 32.7 42 15.3 42 4.5 28.5 8.4 11.5Z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><circle cx="24" cy="24" r="7.5" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M24 16.5V8.5M30.5 20.3l7-4M30.5 27.7l7 4M24 31.5v8M17.5 27.7l-7 4M17.5 20.3l-7-4" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>') },
  docker:    { label:'Docker', tags:/\bdocker\b|containerd|dockerfile/,
    art: lgDraw('<rect x="10" y="19.5" width="7.5" height="6.5" rx="1.2" fill="currentColor"/><rect x="19" y="19.5" width="7.5" height="6.5" rx="1.2" fill="currentColor"/><rect x="28" y="19.5" width="7.5" height="6.5" rx="1.2" fill="currentColor"/><rect x="19" y="11.5" width="7.5" height="6.5" rx="1.2" fill="currentColor"/><rect x="28" y="11.5" width="7.5" height="6.5" rx="1.2" fill="currentColor"/><path d="M4 29.5h34c1.5 7-4 12.5-12 13.5H17C9.5 43 4.5 37.5 4 29.5z" fill="currentColor"/><path d="M38 29.5c2.5-4.5 6.5-6 10-5-1.5 4.5-2.5 8-4.5 10.5z" fill="currentColor"/>') },
  terraform: { label:'Terraform', tags:/\bterraform\b|hashicorp|infrastructure as code|\biac\b|provision/,
    art: lgDraw('<path d="M6 22 15 17v11L6 33z" fill="currentColor"/><path d="M6 10.5 15 5.5v11L6 21.5z" fill="currentColor"/><path d="M18 16 27 11v16l-9 5z" fill="currentColor"/><path d="M30 8.5 39 3.5v11L30 19.5z" fill="currentColor" opacity=".72"/>') },
  linux:     { label:'Linux', tags:/\blinux\b|ubuntu|debian|kernel|\blpi\b/,
    art: lgDraw('<path d="M24 4.5c-4.7 0-8 3.4-8 7.8 0 1.9.7 3.4 1.9 4.5C14.2 19 11 24 11 30.2 11 37.3 16.6 42.5 24 42.5s13-5.2 13-12.3c0-6.2-3.2-11.2-6.9-13.4 1.2-1.1 1.9-2.6 1.9-4.5 0-4.4-3.3-7.8-8-7.8z" fill="currentColor"/><ellipse class="cut" cx="24" cy="32.5" rx="7.5" ry="7"/><ellipse class="cut" cx="24" cy="13" rx="5.2" ry="4.6"/><circle cx="21.9" cy="12" r="1.15" fill="currentColor"/><circle cx="26.1" cy="12" r="1.15" fill="currentColor"/><path d="M21.8 14.6 24 16.8l2.2-2.2z" fill="currentColor"/><path d="M15.5 43.5c1.5 1.6 4.5 2.4 8.5 2.4M32.5 43.5c-1.5 1.6-4.5 2.4-8.5 2.4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>') },
  git:       { label:'Git', tags:/\bgit\b|github|version control|branching|merge conflict/,
    art: lgDraw('<circle cx="11" cy="37" r="5.5" fill="currentColor"/><circle cx="37" cy="11" r="5.5" fill="currentColor"/><circle cx="37" cy="37" r="5.5" fill="currentColor"/><path d="M14.5 33.5C21 27 27 21 33.5 14.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M16.5 37h15" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>') },
  jenkins:   { label:'Jenkins', tags:/\bjenkins\b|ci\/cd|continuous (integration|delivery|deployment)/,
    art: lgDraw('<path d="M15 20.5a9 9 0 0 1 18 0z" fill="currentColor"/><rect x="8.5" y="19.5" width="31" height="3.6" rx="1.8" fill="currentColor"/><circle cx="24" cy="31.5" r="9" fill="currentColor"/><circle class="cut" cx="20.6" cy="30.5" r="1.5"/><circle class="cut" cx="27.4" cy="30.5" r="1.5"/><path d="M18 41.5 24 38.8l6 2.7-6 3.4z" fill="currentColor"/>') },
  nginx:     { label:'NGINX', tags:/\bnginx\b|reverse proxy/,
    art: lgDraw('<path d="M24 5 41 14.5v19L24 43 7 33.5v-19z" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><path d="M16 32.5V16.5l8 8 8-8v16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>') },
  ansible:   { label:'Ansible', tags:/\bansible\b|configuration management|playbook/,
    art: lgDraw('<circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="3.4"/><path fill-rule="evenodd" d="M24 10 12.5 35h6.6l2-4.8h11l2 4.8h6.6L24 10zm0 10.8 3.3 7.6h-6.6L24 20.8z" fill="currentColor"/>') },
  lambda:    { label:'Serverless', tags:/\blambda\b|serverless|function as a service|\bfaas\b|event.driven/,
    art: lgDraw('<rect x="7" y="7" width="34" height="34" rx="8.5" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M16.5 34.5 25 14.5l2.8 9L34.5 18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21.5 27 28.5 34.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>') },

  /* ---- AI & ML frameworks ---- */
  python:    { label:'Python', tags:/\bpython\b|\bpip\b|pandas|django|flask|numpy|\bjupyter\b/,
    art: lgDraw('<path d="M27 9h6a6 6 0 0 1 6 6v3.5a6 6 0 0 1-6 6H17" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/><circle class="cut" cx="30.5" cy="11" r="1.7"/><path d="M21 39h-6a6 6 0 0 1-6-6v-3.5a6 6 0 0 1 6-6h16" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/><circle class="cut" cx="17.5" cy="37" r="1.7"/>') },
  pytorch:   { label:'PyTorch', tags:/\bpytorch\b|\btorch\b/,
    art: lgDraw('<path fill-rule="evenodd" d="M24 6c6 7 10 11 10 17a10 10 0 1 1-20 0c0-4 2.5-7.5 6-11-.5 4 .8 6.5 3 8.5-.5-6 1-10.5 1-14.5zm5.5 21a5.5 5.5 0 1 0-11 0 5.5 5.5 0 0 0 11 0z" fill="currentColor"/>') },
  tensorflow:{ label:'TensorFlow', tags:/\btensorflow\b|\btf\b|keras/,
    art: lgDraw('<path d="M24 5 40 14v18L24 43 8 34V14z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><rect x="15" y="16" width="18" height="5.6" rx="1.6" fill="currentColor"/><rect x="21.2" y="21.6" width="5.6" height="12" rx="1.6" fill="currentColor"/>') },
  hf:        { label:'Hugging Face', tags:/hugging ?face|\bhf\b|transformers library/,
    art: lgDraw('<circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="3.2"/><circle cx="17.5" cy="20" r="2.6" fill="currentColor"/><circle cx="30.5" cy="20" r="2.6" fill="currentColor"/><path d="M16 28.5c4.5 5.5 11.5 5.5 16 0" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>') },
  numpy:     { label:'NumPy', tags:/\bnumpy\b|\bnp\b|ndarray|tensor\b/,
    art: lgDraw('<rect x="7" y="7" width="34" height="34" rx="7.5" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M16 33V16l16 16V16" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>') },
  jupyter:   { label:'Jupyter', tags:/\bjupyter\b|notebook/,
    art: lgDraw('<circle cx="24" cy="24" r="6.5" fill="currentColor"/><ellipse cx="24" cy="24" rx="19" ry="8" fill="none" stroke="currentColor" stroke-width="2.8" transform="rotate(-25 24 24)"/><ellipse cx="24" cy="24" rx="19" ry="8" fill="none" stroke="currentColor" stroke-width="2.8" opacity=".55" transform="rotate(38 24 24)"/><circle cx="40.4" cy="15.8" r="3.2" fill="currentColor"/>') },
  gpu:       { label:'GPU', tags:/\bgpu\b|\bcuda\b|\btpu\b|hardware|accelerat/,
    art: lgDraw('<rect x="13" y="13" width="22" height="22" rx="4.5" fill="none" stroke="currentColor" stroke-width="3.2"/><rect x="20" y="20" width="8" height="8" rx="2" fill="currentColor"/><path d="M18 13V7M24 13V7M30 13V7M18 35v6M24 35v6M30 35v6M13 18H7M13 24H7M13 30H7M35 18h6M35 24h6M35 30h6" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>') },

  /* ---- Concepts ---- */
  llm:       { label:'LLM', tags:/\bllm\b|language model|foundation model|\bgpt\b|chatbot|prompt|text generation/,
    art: lgDraw('<rect x="7" y="8" width="34" height="24" rx="7" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M17 32v7.5L26.5 32" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><path d="M24 12.5 25.9 18 31.5 20 25.9 22 24 27.5 22.1 22 16.5 20 22.1 18z" fill="currentColor"/>') },
  robot:     { label:'Automation', tags:/\brobot|automat|orchestrat|workflow/,
    art: lgDraw('<rect x="9" y="15" width="30" height="22" rx="6.5" fill="none" stroke="currentColor" stroke-width="3.2"/><circle class="cut" cx="18.5" cy="25" r="3"/><circle class="cut" cx="29.5" cy="25" r="3"/><path d="M17.5 32.5h13" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M24 15V9.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="7.5" r="2.8" fill="currentColor"/>') },
  terminal:  { label:'CLI', tags:/\bshell\b|\bbash\b|\bcli\b|terminal|command line|powershell|script/,
    art: lgDraw('<rect x="6" y="9" width="36" height="30" rx="5.5" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="m14.5 19 6 5.5-6 5.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M25.5 30.5h10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>') },
  database:  { label:'Database', tags:/\bdatabase|\bsql\b|postgres|mysql|redis|mongo|schema|\btable\b|index(es)?\b|query/,
    art: lgDraw('<ellipse cx="24" cy="13" rx="15" ry="5.5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M9 13v22c0 3 6.7 5.5 15 5.5s15-2.5 15-5.5V13" fill="none" stroke="currentColor" stroke-width="3"/><path d="M9 24c0 3 6.7 5.5 15 5.5s15-2.5 15-5.5" fill="none" stroke="currentColor" stroke-width="3"/>') },
  network:   { label:'Network', tags:/\bnetwork\b|\bdns\b|\btcp\b|\budp\b|\bvpn\b|subnet|packet|latency|bandwidth|\bcdn\b|load balanc/,
    art: lgDraw('<circle cx="24" cy="10" r="5.5" fill="currentColor"/><circle cx="10" cy="36" r="5.5" fill="currentColor"/><circle cx="38" cy="36" r="5.5" fill="currentColor"/><path d="M24 15.5 12.5 31M24 15.5 35.5 31M15.5 36h17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>') },
  monitor:   { label:'Monitoring', tags:/\bmonitor|metric|alert|observab|dashboard|\bslo\b|\bsla\b|prometheus|grafana|tracing|\blogs?\b/,
    art: lgDraw('<rect x="6" y="8" width="36" height="28" rx="5" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M13 29l6-8 5 5 6-10 5 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 41h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>') },
  memory:    { label:'Context window', tags:/context window|memory|token budget|kv cache|short.term|long.term/,
    art: lgDraw('<rect x="6" y="14" width="30" height="20" rx="4" fill="none" stroke="currentColor" stroke-width="3.2"/><rect x="10" y="18.5" width="4.5" height="11" rx="1.5" fill="currentColor"/><rect x="17" y="18.5" width="4.5" height="11" rx="1.5" fill="currentColor"/><rect x="24" y="18.5" width="4.5" height="11" rx="1.5" fill="currentColor" opacity=".45"/><rect x="38" y="30" width="6" height="5" rx="1.5" fill="currentColor" opacity=".6" transform="rotate(24 41 32)"/><path d="M34 20h6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="3 3"/>') },
  graph:     { label:'Graph', tags:/knowledge graph|graph db|neo4j|ontology|nodes and edges/,
    art: lgDraw('<circle cx="24" cy="11" r="5.5" fill="currentColor"/><circle cx="10" cy="35" r="5.5" fill="currentColor"/><circle cx="38" cy="35" r="5.5" fill="currentColor"/><circle cx="24" cy="39" r="4" fill="currentColor" opacity=".6"/><path d="M21.5 15.5 12.5 30.5M26.5 15.5 35.5 30.5M14.5 36.5l6 1.7M33.5 36.5l-6 1.7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>') },
  chart:     { label:'Analytics', tags:/\bchart|\bplot\b|visuali[sz]|statistic|distribution|histogram|math|linear algebra|calculus|probabilit|optimization/,
    art: lgDraw('<path d="M8 40V8M8 40h34" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="14" y="24" width="6.5" height="12" rx="2" fill="currentColor"/><rect x="24.5" y="15" width="6.5" height="21" rx="2" fill="currentColor"/><rect x="35" y="28" width="6.5" height="8" rx="2" fill="currentColor" opacity=".6"/>') },
  code:      { label:'Code', tags:/\bcode\b|\bapi\b|function|programming|\bsdk\b|syntax|programming/,
    art: lgDraw('<path d="M16 15 7 24l9 9M32 15l9 9-9 9M27 11l-6 26" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>') },
  lock:      { label:'Authentication', tags:/\block|password|\bauth|login|credential|mfa\b|sso\b/,
    art: lgDraw('<rect x="10.5" y="21" width="27" height="19" rx="4.5" fill="currentColor"/><path d="M16 21v-5.5a8 8 0 0 1 16 0V21" fill="none" stroke="currentColor" stroke-width="3.4"/><circle class="cut" cx="24" cy="28.5" r="2.9"/><rect class="cut" x="22.6" y="29.5" width="2.8" height="5.5" rx="1.4"/>') },
  key:       { label:'Encryption keys', tags:/\bkey\b|certificate|\bpki\b|oauth|keypair|key exchange/,
    art: lgDraw('<circle cx="16" cy="24" r="8.5" fill="none" stroke="currentColor" stroke-width="3.6"/><path d="M24.5 24H41M35.5 24v6.5M41 24v5.5" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>') },
  container: { label:'Containers', tags:/\bcontainers?\b|pods?\b|microservice/,
    art: lgDraw('<rect x="7" y="26" width="15" height="15" rx="2.5" fill="currentColor" opacity=".75"/><rect x="25.5" y="26" width="15" height="15" rx="2.5" fill="currentColor" opacity=".75"/><rect x="16.2" y="8.5" width="15" height="15" rx="2.5" fill="currentColor"/>') },
  pipeline:  { label:'Pipeline', tags:/\bpipeline|workflow|\betl\b|feature store|orchestrat/,
    art: lgDraw('<circle cx="9" cy="24" r="6" fill="currentColor"/><circle cx="24" cy="24" r="6" fill="currentColor"/><circle cx="39" cy="24" r="6" fill="currentColor"/><path d="M15.5 24h2M30.5 24h2" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>') },
  shield:    { label:'Security', tags:/\bsecurity|secure|defen[cs]e|threat|vulnerab|zero trust|siem|soc\b/,
    art: lgUse('i-shield') },
  neural:    { label:'Neural nets', tags:/\bneural|perceptron|backprop|deep learning|neuron|hidden layer|foundation|introduct/,
    art: lgUse('i-neural') },
  cloud:     { label:'Cloud', tags:/\bcloud\b|\bsaas\b|\bpaas\b|\biaas\b|region\b/,
    art: lgUse('i-cloud') },
  data:      { label:'Data', tags:/\bdata(set|base|frame)?\b|analytics|etl\b|corpus/,
    art: lgUse('i-data') },
  vision:    { label:'Vision', tags:/\bvision\b|image|object detect|segmentation|\bocr\b|pixel/,
    art: lgUse('i-vision') },
  agent:     { label:'Agents', tags:/\bagents?\b|agentic|tool.use|multi.agent|autonomous/,
    art: lgUse('i-agent') },
  rag:       { label:'RAG', tags:/\brag\b|retriev|vector search|embedding/,
    art: lgUse('i-rag') },
  brain:     { label:'Deep learning', tags:/\bdeep\b|representation|abstraction/,
    art: lgUse('i-brain') },
  cert:      { label:'Certification', tags:/\bcertif|exam|credential|\bbadge\b/,
    art: lgUse('i-award') }
};

/* Return up to `max` logo keys whose tags match the text. */
function detectLogos(text, max) {
  var hay = String(text || '').toLowerCase();
  var out = [];
  for (var k in SYN_LOGOS) {
    if (!Object.prototype.hasOwnProperty.call(SYN_LOGOS, k)) continue;
    try {
      if (SYN_LOGOS[k].tags.test(hay)) out.push(k);
    } catch (e) {}
    if (out.length >= (max || 3)) break;
  }
  return out;
}

function logoSvg(key) {
  var L = SYN_LOGOS[key];
  return L ? L.art : '';
}

function logoLabel(key) {
  var L = SYN_LOGOS[key];
  return L ? L.label : key;
}

/* Compact chip: mark + label */
function logoChip(key, cls) {
  return '<span class="cchip ' + (cls || '') + '" title="' + esc(logoLabel(key)) + '">' +
    logoSvg(key) + '<small>' + esc(logoLabel(key)) + '</small></span>';
}

/* Mark-only chip (for dense rows) */
function logoDot(key) {
  return '<span class="cdot" title="' + esc(logoLabel(key)) + '">' + logoSvg(key) + '</span>';
}
