/* ============================================================
   Synapse — Content Data
   All lesson text and game definitions live here.
   ============================================================ */

const BASE_WORLDS = [
  /* ---------------- WORLD 1 : BEGINNER ---------------- */
  {
    id: 'w1',
    name: 'First Steps',
    tier: 'BEGINNER',
    icon: '🌱',
    color: '#34d399',
    glow: 'rgba(52, 211, 153, .35)',
    tagline: 'What AI is — and where you already use it.',
    levels: [
      {
        id: 'w1l1',
        title: 'What is AI?',
        icon: '🤖',
        xp: 40,
        lesson: {
          intro: 'Artificial Intelligence (AI) is the field of making computers perform tasks that normally need human intelligence — like learning, reasoning, understanding language, and seeing.',
          points: [
            'AI is not magic: it is math + data + code working together.',
            'It powers recommendations, voice assistants, translation, and more.',
            'An AI system improves at a task by learning patterns from examples.'
          ],
          analogy: 'Think of AI as teaching a computer to recognize patterns the way you learn to recognize a friend\'s face — by seeing many examples.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'Which description best fits Artificial Intelligence?',
              options: [
                'A machine that can perform tasks requiring human intelligence',
                'An extremely fast calculator',
                'A special type of computer hardware',
                'A programming language'
              ],
              answer: 0,
              explanation: 'AI aims to mimic human abilities like learning, reasoning and perception — not just compute fast.'
            },
            {
              q: 'Which of these is an AI application?',
              options: ['A light switch', 'Movie recommendations on Netflix', 'A mechanical clock', 'A normal bicycle'],
              answer: 1,
              explanation: 'Recommendation systems learn your preferences from data — that is AI at work.'
            },
            {
              q: 'What does an AI system mainly learn from?',
              options: ['Its imagination', 'Random guesses', 'Data / examples', 'The internet\'s speed'],
              answer: 2,
              explanation: 'Data is the raw material. Models find patterns in the examples they are given.'
            },
            {
              q: 'True or False: AI always thinks exactly the way humans do.',
              options: ['True', 'False'],
              answer: 1,
              explanation: 'AI only mimics certain abilities. It does not reason, feel, or understand the world like a person.'
            }
          ]
        }
      },
      {
        id: 'w1l2',
        title: 'AI, ML & Deep Learning',
        icon: '🪆',
        xp: 45,
        lesson: {
          intro: 'These three terms are often mixed up, but they fit inside each other like Russian dolls.',
          points: [
            'AI is the biggest umbrella — any technique that makes machines act intelligently.',
            'Machine Learning (ML) is a subset of AI where systems learn from data instead of being explicitly programmed.',
            'Deep Learning (DL) is a subset of ML that uses neural networks with many layers.'
          ],
          analogy: 'AI ⊃ ML ⊃ Deep Learning. Every deep-learning system is ML, and every ML system is AI — but not the other way around.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'Which relationship is correct?',
              options: [
                'AI ⊂ ML ⊂ Deep Learning',
                'Deep Learning ⊂ ML ⊂ AI',
                'ML ⊂ AI ⊂ Deep Learning',
                'They are all the same thing'
              ],
              answer: 1,
              explanation: 'Deep Learning is a kind of ML, which is a kind of AI.'
            },
            {
              q: 'Which term is the broadest?',
              options: ['Deep Learning', 'Machine Learning', 'Artificial Intelligence', 'Neural Networks'],
              answer: 2,
              explanation: 'AI is the overall field; the others are specialized parts of it.'
            },
            {
              q: 'What makes learning "deep"?',
              options: ['It happens at night', 'It uses many layers of neurons', 'It is very fast', 'It needs no data'],
              answer: 1,
              explanation: 'Deep = many layers, which lets the model build up complex features step by step.'
            },
            {
              q: 'In Machine Learning, the model…',
              options: [
                'Is written with thousands of manual rules',
                'Learns patterns from examples',
                'Never makes mistakes',
                'Only works with text'
              ],
              answer: 1,
              explanation: 'Instead of hand-coding rules, ML learns the rules from data.'
            }
          ]
        }
      },
      {
        id: 'w1l3',
        title: 'AI All Around You',
        icon: '🔍',
        xp: 50,
        lesson: {
          intro: 'AI is already part of your daily life. Your mission: sort each item into "AI-powered" or "Not AI".',
          points: [
            'AI systems notice patterns and make predictions or decisions.',
            'Simple machines that follow fixed rules are usually not AI.',
            'If it adapts or learns from data, chances are it is AI.'
          ],
          analogy: 'A calculator follows exact rules (not AI). A spam filter learns what spam looks like (AI).'
        },
        game: {
          type: 'sort',
          instruction: 'Tap an item, then tap the bucket where it belongs (or drag it).',
          buckets: [
            { id: 'ai', label: 'AI-powered', icon: '🧠' },
            { id: 'not', label: 'Not AI', icon: '⚙️' }
          ],
          items: [
            { text: 'Netflix movie suggestions', bucket: 'ai' },
            { text: 'Voice assistant (Siri / Alexa)', bucket: 'ai' },
            { text: 'Self-driving car', bucket: 'ai' },
            { text: 'Email spam filter', bucket: 'ai' },
            { text: 'Face unlock on your phone', bucket: 'ai' },
            { text: 'Google Translate', bucket: 'ai' },
            { text: 'A basic pocket calculator', bucket: 'not' },
            { text: 'A mechanical clock', bucket: 'not' },
            { text: 'A light bulb', bucket: 'not' },
            { text: 'A manual bicycle', bucket: 'not' }
          ]
        }
      },
      {
        id: 'w1l4',
        title: 'Narrow vs General AI',
        icon: '🎯',
        xp: 50,
        lesson: {
          intro: 'Not all AI is created equal. Researchers describe AI in three levels of generality.',
          points: [
            'ANI (Artificial Narrow Intelligence): good at ONE task. Everything we have today is ANI.',
            'AGI (Artificial General Intelligence): human-level flexibility across many tasks — still hypothetical.',
            'ASI (Artificial Superintelligence): smarter than humans at almost everything — purely theoretical.'
          ],
          analogy: 'A champion chess AI can beat a grandmaster but cannot tie its own shoes — that is narrow AI.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'What kind of AI exists today?',
              options: ['Only narrow AI (ANI)', 'General AI (AGI)', 'Superintelligence (ASI)', 'All three'],
              answer: 0,
              explanation: 'Every real system today is specialized — even the most advanced ones.'
            },
            {
              q: 'A chatbot that can only discuss weather is an example of…',
              options: ['AGI', 'ANI', 'ASI', 'Human intelligence'],
              answer: 1,
              explanation: 'It is narrow: excellent at one job, not flexible like a person.'
            },
            {
              q: 'AGI refers to AI that…',
              options: [
                'Only plays games',
                'Has human-level general intelligence',
                'Is slower than humans',
                'Cannot learn'
              ],
              answer: 1,
              explanation: 'General AI would understand and learn across many different domains, like a human.'
            },
            {
              q: 'Why is narrow AI still incredibly useful?',
              options: [
                'It can do one specific task extremely well',
                'It is conscious',
                'It needs no testing',
                'It can do everything at once'
              ],
              answer: 0,
              explanation: 'Specialized systems can outperform humans at focused tasks.'
            }
          ]
        }
      }
    ]
  },

  /* ---------------- WORLD 2 : INTERMEDIATE ---------------- */
  {
    id: 'w2',
    name: 'How Machines Learn',
    tier: 'INTERMEDIATE',
    icon: '🧪',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, .35)',
    tagline: 'Data, training, and the recipes behind models.',
    levels: [
      {
        id: 'w2l1',
        title: 'Data Is King',
        icon: '📊',
        xp: 55,
        lesson: {
          intro: 'A model is only as good as the data it learns from. Feed it junk and it learns junk.',
          points: [
            '"Garbage in, garbage out" — poor data produces poor predictions.',
            'More *relevant* and *varied* data usually helps the model generalize.',
            'Bias in the data becomes bias in the model — fairness starts with the dataset.'
          ],
          analogy: 'If you only ever show a student cat photos, they will think every animal is a cat.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'What does "garbage in, garbage out" mean?',
              options: [
                'Bad data leads to bad results',
                'AI deletes bad files',
                'Computers smell bad',
                'Old computers are slower'
              ],
              answer: 0,
              explanation: 'The quality of the output is limited by the quality of the input data.'
            },
            {
              q: 'A face-recognition model trained mostly on one skin tone will likely…',
              options: [
                'Work equally well for everyone',
                'Perform worse on other skin tones',
                'Become faster',
                'Need no testing'
              ],
              answer: 1,
              explanation: 'This is data bias — the model learned from an unrepresentative sample.'
            },
            {
              q: 'Which usually improves a model?',
              options: [
                'Fewer, less varied examples',
                'More relevant, diverse examples',
                'Removing all labels',
                'Random noise'
              ],
              answer: 1,
              explanation: 'Diverse, high-quality data helps the model generalize to new cases.'
            },
            {
              q: 'Data that has been tagged with the correct answer is called…',
              options: ['Unlabeled data', 'Labeled data', 'Raw data', 'Hidden data'],
              answer: 1,
              explanation: 'Labels are the "right answers" used by supervised learning.'
            }
          ]
        }
      },
      {
        id: 'w2l2',
        title: 'Train a Classifier',
        icon: '🐱',
        xp: 60,
        lesson: {
          intro: 'Let\'s train a cat-vs-dog classifier! Sort the examples by the clues. Every correct sort is like a training example the model learns from.',
          points: [
            'A classifier learns to assign an input to one of several categories.',
            'It uses features (clues) like shape, sound, and behaviour.',
            'The more good examples it trains on, the better it gets.'
          ],
          analogy: 'You are the teacher here: each correct answer is one more lesson for the model.'
        },
        game: {
          type: 'sort',
          instruction: 'Read each clue, then sort it into the Cat or Dog bucket.',
          buckets: [
            { id: 'cat', label: 'Cat', icon: '🐱' },
            { id: 'dog', label: 'Dog', icon: '🐶' }
          ],
          items: [
            { text: 'Purr • pointy ears • whiskers', bucket: 'cat' },
            { text: 'Barks • wagging tail', bucket: 'dog' },
            { text: 'Chases laser pointers', bucket: 'cat' },
            { text: 'Fetches a ball', bucket: 'dog' },
            { text: 'Kneads with its paws', bucket: 'cat' },
            { text: 'Loyal "good boy" energy', bucket: 'dog' },
            { text: 'Hisses when scared', bucket: 'cat' },
            { text: 'Sniffs the walk excitedly', bucket: 'dog' }
          ]
        }
      },
      {
        id: 'w2l3',
        title: 'Features & Labels',
        icon: '🏷️',
        xp: 55,
        lesson: {
          intro: 'Models learn a mapping from features to labels. Getting this vocabulary right makes everything else easier.',
          points: [
            'A feature is an input property — e.g., "number of rooms" for a house price model.',
            'A label is the correct output — e.g., the actual price of that house.',
            'Training = showing many (features → label) pairs until the model can predict new ones.'
          ],
          analogy: 'Features are the clues on a quiz; the label is the answer key the model studies from.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'In a model that predicts house prices, "square footage" is a…',
              options: ['Label', 'Feature', 'Weight', 'Loss'],
              answer: 1,
              explanation: 'Square footage is an input clue — a feature.'
            },
            {
              q: 'The correct answer used during training is called the…',
              options: ['Feature', 'Input', 'Label', 'Prediction'],
              answer: 2,
              explanation: 'The label is the ground truth the model learns to reproduce.'
            },
            {
              q: 'After training, the model\'s guessed answer is a…',
              options: ['Label', 'Dataset', 'Prediction', 'Feature'],
              answer: 2,
              explanation: 'A prediction is the model\'s output for a new, unseen input.'
            },
            {
              q: 'A good set of features should…',
              options: [
                'Be unrelated to the task',
                'Contain useful information for the prediction',
                'Always be numbers only',
                'Include the label itself'
              ],
              answer: 1,
              explanation: 'Features must carry signal relevant to what you want to predict. (Leaking the label is cheating!)'
            }
          ]
        }
      },
      {
        id: 'w2l4',
        title: 'Three Ways to Learn',
        icon: '🧭',
        xp: 60,
        lesson: {
          intro: 'There are three big "learning styles" in machine learning.',
          points: [
            'Supervised learning: learns from labeled examples (classification, regression).',
            'Unsupervised learning: finds structure in unlabeled data (clustering, grouping).',
            'Reinforcement learning: an agent learns by trial and error using rewards.'
          ],
          analogy: 'Supervised = learning with an answer key. Unsupervised = sorting a mixed pile with no labels. Reinforcement = learning a game by scoring points.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'Learning from labeled examples is called…',
              options: ['Unsupervised', 'Supervised', 'Reinforcement', 'Deep'],
              answer: 1,
              explanation: 'Supervised learning uses input → correct-output pairs.'
            },
            {
              q: 'Grouping similar customers without any labels is…',
              options: ['Supervised', 'Unsupervised', 'Reinforcement', 'Transfer'],
              answer: 1,
              explanation: 'Clustering is a classic unsupervised task.'
            },
            {
              q: 'A game AI that learns by earning rewards uses…',
              options: ['Supervised learning', 'Unsupervised learning', 'Reinforcement learning', 'Sorting'],
              answer: 2,
              explanation: 'Reinforcement learning optimizes for rewards through trial and error.'
            },
            {
              q: 'Predicting a house\'s price (a number) is a…',
              options: ['Classification task', 'Regression task', 'Clustering task', 'Sorting task'],
              answer: 1,
              explanation: 'Regression predicts continuous numbers; classification predicts categories.'
            }
          ]
        }
      }
    ]
  },

  /* ---------------- WORLD 3 : ADVANCED ---------------- */
  {
    id: 'w3',
    name: 'Neural Networks',
    tier: 'ADVANCED',
    icon: '🧠',
    color: '#a78bfa',
    glow: 'rgba(167, 139, 250, .35)',
    tagline: 'Meet the neurons that power deep learning.',
    levels: [
      {
        id: 'w3l1',
        title: 'Meet the Neuron',
        icon: '⚡',
        xp: 65,
        lesson: {
          intro: 'An artificial neuron multiplies each input by a weight, adds a bias, and passes the result through an activation function. Your job: tune the weights so the neuron acts like an OR gate.',
          points: [
            'Inputs are multiplied by weights — weights control how important each input is.',
            'A bias shifts the result, like a threshold.',
            'An activation function decides whether the neuron "fires" (outputs 1) or not (0).'
          ],
          analogy: 'A neuron is like a tiny voting machine: each input casts a weighted vote and the bias is the bar needed to win.'
        },
        game: {
          type: 'perceptron',
          instruction: 'Slide the two weights and the bias so the neuron matches an OR gate for all four inputs. Then press Check.',
          goal: 'OR gate: output 1 if either input is 1, otherwise 0.',
          weightLabels: ['Weight for input A', 'Weight for input B']
        }
      },
      {
        id: 'w3l2',
        title: 'Build a Network',
        icon: '🕸️',
        xp: 65,
        lesson: {
          intro: 'One neuron is limited. Stack many into layers and you get a neural network that can learn very complex patterns.',
          points: [
            'Input layer receives the data; hidden layers transform it; output layer gives the answer.',
            'Every connection has a weight that the network learns during training.',
            'Information flows forward — this is called a forward pass.'
          ],
          analogy: 'Each layer is a team refining the answer: the first spots simple lines, the next spots shapes, the last recognizes the object.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'Which layer receives the raw input data?',
              options: ['Hidden layer', 'Output layer', 'Input layer', 'Bias layer'],
              answer: 2,
              explanation: 'The input layer is where data first enters the network.'
            },
            {
              q: 'Layers between input and output are called…',
              options: ['Hidden layers', 'Final layers', 'Bias layers', 'Outer layers'],
              answer: 0,
              explanation: 'Hidden layers do the intermediate processing.'
            },
            {
              q: 'What does each connection between neurons have?',
              options: ['A name', 'A weight', 'A color', 'A label'],
              answer: 1,
              explanation: 'Weights are the learned parameters that control signal strength.'
            },
            {
              q: 'Passing data from input to output is a…',
              options: ['Backward pass', 'Forward pass', 'Side pass', 'Reset'],
              answer: 1,
              explanation: 'A forward pass computes the prediction; learning adjusts weights afterward.'
            }
          ]
        }
      },
      {
        id: 'w3l3',
        title: 'Learning by Trial',
        icon: '📉',
        xp: 70,
        lesson: {
          intro: 'How does a network improve? It measures its error (loss), then nudges its weights to reduce that loss. This is gradient descent.',
          points: [
            'Loss is a number that says how wrong the model is — lower is better.',
            'The gradient points toward the steepest increase, so we step in the opposite direction.',
            'Repeating many small steps eventually reaches a low-loss "sweet spot".'
          ],
          analogy: 'Imagine standing on a foggy hill and wanting to reach the bottom. You feel which way is downhill and take small steps — that is gradient descent.'
        },
        game: {
          type: 'gradient',
          instruction: 'Use the slider (or the step button) to move the weight until the loss is below 1.2. Watch how each step goes downhill.',
          target: 1.2
        }
      },
      {
        id: 'w3l4',
        title: 'Deep Learning',
        icon: '🏊',
        xp: 70,
        lesson: {
          intro: 'Deep learning uses many layers to automatically discover features — no manual feature engineering needed.',
          points: [
            'Early layers learn simple patterns; deeper layers combine them into complex concepts.',
            'CNNs excel at images, RNNs at sequences, and Transformers at language.',
            'It needs large amounts of data and compute power to shine.'
          ],
          analogy: 'For face recognition: edges → eyes/noses → faces. Each layer learns a higher-level feature than the last.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'What do deeper layers typically learn?',
              options: [
                'Only random noise',
                'Simpler features than earlier layers',
                'More complex, abstract features',
                'Nothing useful'
              ],
              answer: 2,
              explanation: 'Features get progressively more abstract as you go deeper.'
            },
            {
              q: 'Which architecture is especially good for images?',
              options: ['CNN', 'RNN', 'Decision tree', 'Linear regression'],
              answer: 0,
              explanation: 'Convolutional Neural Networks are designed for grid-like data such as images.'
            },
            {
              q: 'Deep learning usually requires…',
              options: ['Almost no data', 'Lots of data and compute', 'Only text data', 'No training'],
              answer: 1,
              explanation: 'Many parameters need large datasets and GPUs to train well.'
            },
            {
              q: 'Which architecture powers most modern language models?',
              options: ['CNN', 'Transformer', 'K-means', 'PCA'],
              answer: 1,
              explanation: 'Transformers and their attention mechanism are the foundation of today\'s LLMs.'
            }
          ]
        }
      }
    ]
  },

  /* ---------------- WORLD 4 : EXPERT ---------------- */
  {
    id: 'w4',
    name: 'Generative AI & Beyond',
    tier: 'EXPERT',
    icon: '✨',
    color: '#fb923c',
    glow: 'rgba(251, 146, 60, .35)',
    tagline: 'Create with AI, and use it responsibly.',
    levels: [
      {
        id: 'w4l1',
        title: 'How LLMs Work',
        icon: '💬',
        xp: 75,
        lesson: {
          intro: 'Large Language Models (LLMs) like ChatGPT are trained to predict the next token — over and over — until they form a response.',
          points: [
            'Text is split into tokens (pieces of words), which the model represents as numbers.',
            'Pre-training on huge text corpora teaches patterns of language and knowledge.',
            'The Transformer\'s "attention" lets the model weigh which earlier tokens matter most.',
            'Fine-tuning and RLHF help align answers with what humans find helpful.'
          ],
          analogy: 'An LLM is a super-powered autocomplete: it keeps guessing the most likely next word, guided by everything it has read.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'What is an LLM primarily trained to do?',
              options: [
                'Memorize entire books word for word',
                'Predict the next token in a sequence',
                'Count words perfectly',
                'Translate only one language'
              ],
              answer: 1,
              explanation: 'Next-token prediction over massive text is the core training objective.'
            },
            {
              q: 'A "token" is…',
              options: [
                'A special keyboard key',
                'A piece of text (like a word or part of a word)',
                'A type of computer',
                'An error message'
              ],
              answer: 1,
              explanation: 'Models read and write in tokens, not whole sentences at once.'
            },
            {
              q: 'The key mechanism inside modern LLMs is…',
              options: ['Attention / Transformers', 'Bubble sort', 'A calculator', 'A database lookup'],
              answer: 0,
              explanation: 'Attention lets the model focus on relevant parts of the input.'
            },
            {
              q: 'Why use fine-tuning or RLHF?',
              options: [
                'To make the model slower',
                'To better align answers with human preferences',
                'To delete all data',
                'To remove the need for training'
              ],
              answer: 1,
              explanation: 'These steps help the assistant be safer and more useful.'
            }
          ]
        }
      },
      {
        id: 'w4l2',
        title: 'Prompt Engineering Lab',
        icon: '🪄',
        xp: 80,
        lesson: {
          intro: 'The quality of an AI answer depends heavily on your prompt. A great prompt gives role, task, audience, format, tone and context.',
          points: [
            'Assign a role or persona: "Act as a friendly science teacher…"',
            'Be specific about the task, audience, length and format.',
            'Add context and constraints; give an example if you can.',
            'Iterate — good prompting is a conversation, not a single try.'
          ],
          analogy: 'A vague prompt is like telling a chef "make food". A clear prompt says "make a vegan lasagne for four, under 30 minutes".'
        },
        game: {
          type: 'prompt',
          instruction: 'Write a prompt that gets an AI to write a short, fun intro to renewable energy for a 10-year-old.',
          scenario: 'Goal: a fun, easy-to-understand blog intro about renewable energy for a 10-year-old.',
          keywords: [
            { word: '10-year-old', hint: 'mention the audience (a 10-year-old)', points: 25 },
            { word: 'act as', hint: 'give it a role / persona ("act as…")', points: 20 },
            { word: 'short', hint: 'ask for a short length', points: 15 },
            { word: 'fun', hint: 'ask for a fun / friendly tone', points: 15 },
            { word: 'blog', hint: 'specify the format (blog intro)', points: 15 },
            { word: 'simple', hint: 'ask for simple language', points: 10 }
          ],
          example: 'Act as a friendly science teacher. Write a short, fun blog intro about renewable energy for a 10-year-old. Use simple words and one fun analogy about the sun and wind.'
        }
      },
      {
        id: 'w4l3',
        title: 'Spot AI-Generated Text',
        icon: '🕵️',
        xp: 75,
        lesson: {
          intro: 'AI text can be smooth and polished, but it often has tells: repetition, vague claims, no personal detail, and overly neat structure.',
          points: [
            'AI often uses formulaic phrasing and balanced "on the one hand… on the other hand" structures.',
            'It may invent confident-sounding but fake facts (hallucinations).',
            'Human writing tends to have specific details, opinions, and natural quirks.'
          ],
          analogy: 'Think of it like spotting a very tidy hotel room — nothing is out of place, which can feel unnatural.'
        },
        game: {
          type: 'sort',
          instruction: 'Sort each snippet by whether it feels AI-generated or human-written.',
          buckets: [
            { id: 'ai', label: 'Likely AI', icon: '🤖' },
            { id: 'human', label: 'Likely human', icon: '✍️' }
          ],
          items: [
            { text: '"It is important to note that renewable energy has many benefits. In conclusion, it is clear that renewable energy is important for the future."', bucket: 'ai' },
            { text: '"I burned the toast again this morning — the smoke alarm is officially my least favorite roommate."', bucket: 'human' },
            { text: '"Furthermore, additionally, moreover, the aforementioned aspects should be considered in their entirety."', bucket: 'ai' },
            { text: '"Grandma\'s secret was a pinch of cinnamon. Still can\'t quite match it."', bucket: 'human' },
            { text: '"As an AI language model, I cannot provide personal opinions, but I can offer a balanced overview."', bucket: 'ai' },
            { text: '"Honestly? I have no idea why the cat does that. Cats are just like that."', bucket: 'human' }
          ]
        }
      },
      {
        id: 'w4l4',
        title: 'Ethics & The Future',
        icon: '⚖️',
        xp: 85,
        lesson: {
          intro: 'Powerful AI comes with real responsibilities. The final boss: use AI wisely.',
          points: [
            'Bias and fairness: models can amplify harmful patterns in their training data.',
            'Privacy: be careful what personal data you share with AI tools.',
            'Misinformation: AI can produce convincing false content — verify important claims.',
            'Jobs & alignment: AI will change work, and we must keep systems aligned with human values.'
          ],
          analogy: 'AI is like a powerful tool in a workshop — it can build amazing things or cause harm; the craftsperson decides how to use it.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'If an AI model treats people unfairly, the cause is often…',
              options: [
                'The computer is evil',
                'Bias in its training data',
                'It ran too fast',
                'Too much RAM'
              ],
              answer: 1,
              explanation: 'Models learn patterns from data — biased data produces biased behaviour.'
            },
            {
              q: 'An AI confidently states a fake fact. This is called a…',
              options: ['Hallucination', 'Compression', 'Upgrade', 'Backup'],
              answer: 0,
              explanation: 'Hallucinations are plausible but false outputs — always verify key facts.'
            },
            {
              q: 'What is a responsible habit when using AI?',
              options: [
                'Share passwords with it',
                'Believe every answer blindly',
                'Verify important information and protect private data',
                'Never question it'
              ],
              answer: 2,
              explanation: 'Critical thinking and privacy care are essential AI literacy skills.'
            },
            {
              q: '"AI alignment" means making sure AI systems…',
              options: [
                'Are perfectly fast',
                'Behave in ways that match human values and goals',
                'Only run at night',
                'Never use data'
              ],
              answer: 1,
              explanation: 'Alignment research aims to keep AI helpful, harmless, and honest.'
            }
          ]
        }
      }
    ]
  },

  /* ---------------- WORLD 5 : APPLIED ---------------- */
  {
    id: 'w5',
    name: 'AI in the Real World',
    tier: 'APPLIED',
    icon: '🌐',
    color: '#14b8a6',
    glow: 'rgba(20, 184, 166, .3)',
    tagline: 'Seeing, reading, hearing and moving — AI out in the wild.',
    levels: [
      {
        id: 'w5l1',
        title: 'Computer Vision',
        icon: '👁️',
        xp: 65,
        lesson: {
          intro: 'Computer Vision (CV) gives machines the ability to interpret images and videos — not just store them.',
          points: [
            'Classification labels a whole image ("cat"). Detection finds objects and draws boxes around them.',
            'Segmentation goes further, marking the exact pixels belonging to each object.',
            'CNNs (Convolutional Neural Networks) are the workhorse architecture for images.',
            'Real-world challenges include changing light, angles, blur and occlusions.'
          ],
          analogy: 'A child learns to recognize dogs by seeing many dog photos. A CV model does the same — but with millions of examples.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'Which CV task labels an entire image with one category?',
              options: ['Object detection', 'Classification', 'Segmentation', 'Translation'],
              answer: 1,
              explanation: 'Classification assigns one label to the whole image.'
            },
            {
              q: 'A self-driving car draws boxes around pedestrians and signs. That is…',
              options: ['Classification', 'Object detection', 'Compression', 'Clustering'],
              answer: 1,
              explanation: 'Detection finds objects AND locates them with bounding boxes.'
            },
            {
              q: 'Which architecture is most associated with computer vision?',
              options: ['CNN', 'K-means', 'Linear regression', 'Decision stump'],
              answer: 0,
              explanation: 'Convolutional Neural Networks are built for grid-like data such as pixels.'
            },
            {
              q: 'Why does a vision model fail on a photo taken in the dark?',
              options: [
                'It is tired',
                'The training data may not include such lighting conditions',
                'Cameras hate darkness',
                'It only works on weekends'
              ],
              answer: 1,
              explanation: 'Models generalize from what they saw in training — unusual conditions can be out of distribution.'
            }
          ]
        }
      },
      {
        id: 'w5l2',
        title: 'Natural Language Processing',
        icon: '📝',
        xp: 70,
        lesson: {
          intro: 'Natural Language Processing (NLP) helps computers read, understand and generate human language.',
          points: [
            'Text is split into tokens, then turned into numeric vectors called embeddings.',
            'Embeddings place words with similar meanings near each other.',
            'Common tasks: translation, sentiment analysis, summarization and question answering.',
            'Getting meaning right is hard because of sarcasm, context and ambiguity.'
          ],
          analogy: 'A dictionary gives definitions; embeddings give words a "location" so related words sit close together.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'Splitting text into words or word-pieces is called…',
              options: ['Tokenization', 'Compression', 'Rendering', 'Encoding audio'],
              answer: 0,
              explanation: 'Tokenization converts text into the units a model processes.'
            },
            {
              q: 'A numeric vector that captures a word\'s meaning is an…',
              options: ['Icon', 'Embedding', 'Image', 'Index'],
              answer: 1,
              explanation: 'Embeddings represent meaning as positions in a numeric space.'
            },
            {
              q: 'Deciding if a review is positive or negative is…',
              options: ['Sentiment analysis', 'Object detection', 'Clustering', 'Regression'],
              answer: 0,
              explanation: 'Sentiment analysis classifies the emotional tone of text.'
            },
            {
              q: 'Why is NLP challenging?',
              options: [
                'Language has no structure',
                'Words can be ambiguous and context-dependent',
                'Computers cannot store text',
                'There is too little text available'
              ],
              answer: 1,
              explanation: 'Sarcasm, idioms and context make meaning difficult to pin down.'
            }
          ]
        }
      },
      {
        id: 'w5l3',
        title: 'Speech & Sound AI',
        icon: '🎙️',
        xp: 65,
        lesson: {
          intro: 'AI works with sound too. Some systems turn speech into text; others turn text into speech.',
          points: [
            'Speech recognition (ASR) converts spoken audio into written words.',
            'Text-to-speech (TTS) generates spoken audio from written text.',
            'Models analyze spectrograms — visual patterns of sound frequencies.',
            'Accents, background noise and slang remain tricky.'
          ],
          analogy: 'ASR is a super-fast transcriptionist; TTS is a synthetic narrator.'
        },
        game: {
          type: 'sort',
          instruction: 'Sort each example into speech recognition (audio → text) or speech generation (text → audio).',
          buckets: [
            { id: 'rec', label: 'Speech recognition', icon: '👂' },
            { id: 'gen', label: 'Speech generation', icon: '🔊' }
          ],
          items: [
            { text: 'Transcribing a voicemail into text', bucket: 'rec' },
            { text: 'Siri reading your message aloud', bucket: 'gen' },
            { text: 'Voice commands steering a car', bucket: 'rec' },
            { text: 'An AI audiobook narrator', bucket: 'gen' },
            { text: 'Live captions on a video call', bucket: 'rec' },
            { text: 'A talking GPS giving directions', bucket: 'gen' },
            { text: 'Searching voicemail by spoken keywords', bucket: 'rec' },
            { text: 'Dubbing a movie into another language', bucket: 'gen' }
          ]
        }
      },
      {
        id: 'w5l4',
        title: 'Robots & Self-Driving',
        icon: '🚗',
        xp: 70,
        lesson: {
          intro: 'Robots and autonomous vehicles close the loop: they sense the world, decide what to do, and act.',
          points: [
            'The loop is: perceive → decide → act, repeated many times per second.',
            'Sensors include cameras, radar, lidar and GPS.',
            'AI interprets sensor data to predict what happens next and choose safe actions.',
            'The real world is unpredictable, so robustness and testing are critical.'
          ],
          analogy: 'It is like riding a bike: your eyes (sensors) see, your brain (model) decides, and your hands (actuators) steer.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'What is the basic loop of an autonomous system?',
              options: [
                'Buy → sell → profit',
                'Perceive → decide → act',
                'Sleep → wake → repeat',
                'Type → print → save'
              ],
              answer: 1,
              explanation: 'Sense the world, choose an action, then carry it out — continuously.'
            },
            {
              q: 'Which is NOT a common robot sensor?',
              options: ['Camera', 'Lidar', 'Radar', 'Spreadsheet'],
              answer: 3,
              explanation: 'Spreadsheets store data; they do not sense the physical world.'
            },
            {
              q: 'Why is driving hard for AI?',
              options: [
                'Roads are perfectly predictable',
                'The world is messy and full of unexpected events',
                'Cars have no sensors',
                'AI cannot process images'
              ],
              answer: 1,
              explanation: 'Unpredictable pedestrians, weather and other drivers demand robust perception.'
            },
            {
              q: 'In the loop, the "act" step is performed by…',
              options: ['Actuators / motors', 'The training data', 'The loss function', 'A tokenizer'],
              answer: 0,
              explanation: 'Actuators turn a decision into physical movement.'
            }
          ]
        }
      }
    ]
  },

  /* ---------------- WORLD 6 : MODEL CRAFT ---------------- */
  {
    id: 'w6',
    name: 'Model Craft',
    tier: 'ADVANCED',
    icon: '🛠️',
    color: '#6366f1',
    glow: 'rgba(99, 102, 241, .3)',
    tagline: 'Make models reliable, measure them, and ship them.',
    levels: [
      {
        id: 'w6l1',
        title: 'Overfitting & Generalization',
        icon: '🧩',
        xp: 75,
        lesson: {
          intro: 'A model that memorizes its training examples but fails on new ones is overfitting. The goal is generalization.',
          points: [
            'Underfitting: model is too simple and misses the pattern.',
            'Overfitting: model memorizes noise and detail instead of the pattern.',
            'Hold out a test set the model never sees during training to check generalization.',
            'More data, simpler models, regularization and early stopping help prevent overfitting.'
          ],
          analogy: 'Overfitting is like memorizing the answers to last year\'s exam instead of actually learning the subject.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'A model scores 99% on training data but 60% on new data. It is…',
              options: ['Underfitting', 'Overfitting', 'Perfect', 'Clustering'],
              answer: 1,
              explanation: 'It memorized training examples instead of learning general patterns.'
            },
            {
              q: 'What is a test set used for?',
              options: [
                'Training the model faster',
                'Checking performance on unseen data',
                'Deleting bad data',
                'Increasing the file size'
              ],
              answer: 1,
              explanation: 'A held-out test set estimates how the model will behave in the real world.'
            },
            {
              q: 'Which helps reduce overfitting?',
              options: ['More memorization', 'Regularization', 'Fewer test examples', 'Bigger fonts'],
              answer: 1,
              explanation: 'Regularization discourages overly complex solutions.'
            },
            {
              q: 'Underfitting means the model…',
              options: [
                'Is too simple to capture the pattern',
                'Memorizes everything',
                'Has perfect accuracy',
                'Only works on images'
              ],
              answer: 0,
              explanation: 'An underfit model has not learned enough structure from the data.'
            }
          ]
        }
      },
      {
        id: 'w6l2',
        title: 'Evaluation Metrics',
        icon: '📏',
        xp: 80,
        lesson: {
          intro: 'Accuracy alone can mislead — especially when classes are imbalanced. Match each metric to what it measures.',
          points: [
            'Precision asks: of the things we flagged, how many were right?',
            'Recall asks: of all the real cases, how many did we find?',
            'F1 balances precision and recall into one number.',
            'A confusion matrix shows predicted versus actual outcomes in a table.'
          ],
          analogy: 'A spam filter with high precision rarely sends real mail to spam; high recall means it rarely misses actual spam.'
        },
        game: {
          type: 'match',
          instruction: 'Match each term on the left with its meaning on the right. Click a term, then its match.',
          pairs: [
            { left: 'Accuracy', right: 'Fraction of all predictions that are correct' },
            { left: 'Precision', right: 'Of those flagged positive, how many really were?' },
            { left: 'Recall', right: 'Of all real positives, how many did we find?' },
            { left: 'F1 score', right: 'A single score balancing precision and recall' },
            { left: 'Confusion matrix', right: 'Table of predicted vs actual outcomes' }
          ]
        }
      },
      {
        id: 'w6l3',
        title: 'Transfer Learning',
        icon: '🔁',
        xp: 80,
        lesson: {
          intro: 'Why start from scratch? Transfer learning reuses a model trained on a big task and adapts it to yours.',
          points: [
            'Pretrained models have already learned useful general features.',
            'Freeze early layers, then train only the final layers on your small dataset.',
            'Fine-tuning adjusts some of the pretrained weights for your specific task.',
            'It saves time, data and computing power.'
          ],
          analogy: 'Someone who already knows how to drive can learn a new car much faster than a total beginner.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'Transfer learning reuses a model that was…',
              options: [
                'Never trained',
                'Already trained on a related task',
                'Deleted',
                'Built without data'
              ],
              answer: 1,
              explanation: 'Pretrained knowledge is transferred to a new, usually smaller task.'
            },
            {
              q: 'Freezing early layers means…',
              options: [
                'Deleting them',
                'Keeping their weights fixed during training',
                'Making them larger',
                'Skipping them'
              ],
              answer: 1,
              explanation: 'Their learned features are kept while new layers adapt.'
            },
            {
              q: 'A big benefit of transfer learning is…',
              options: [
                'No testing needed',
                'Less data and compute required',
                'Perfect accuracy guaranteed',
                'It only works with text'
              ],
              answer: 1,
              explanation: 'You reuse learned features instead of learning everything from zero.'
            },
            {
              q: 'Fine-tuning means…',
              options: [
                'Slightly adjusting a pretrained model for your task',
                'Rebuilding the model from scratch',
                'Making the model smaller only',
                'Removing all labels'
              ],
              answer: 0,
              explanation: 'Fine-tuning adapts pretrained weights with your own data.'
            }
          ]
        }
      },
      {
        id: 'w6l4',
        title: 'Deploying AI',
        icon: '🚀',
        xp: 85,
        lesson: {
          intro: 'A trained model only creates value when people can use it. Deployment turns a model into a service.',
          points: [
            'Models are often served through an API that apps call with new inputs.',
            'Monitor for data drift — real-world inputs change over time.',
            'Retrain when performance degrades; keep versions of models and data.',
            'Watch latency, cost and privacy in production.'
          ],
          analogy: 'Training is baking the cake; deployment is delivering it fresh to customers and checking they enjoy it.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'How do apps commonly use a deployed model?',
              options: ['Through an API', 'By reading the source code', 'Via email only', 'Printing it'],
              answer: 0,
              explanation: 'An API lets applications send inputs and receive predictions.'
            },
            {
              q: 'Data drift means…',
              options: [
                'Data is stored twice',
                'Real inputs change so the model gets worse',
                'The model is faster',
                'Data is deleted'
              ],
              answer: 1,
              explanation: 'When live data differs from training data, performance can drop.'
            },
            {
              q: 'Why keep model versions?',
              options: [
                'To compare and roll back if something breaks',
                'To make files bigger',
                'Because the law requires duplicate files',
                'To delete old data'
              ],
              answer: 0,
              explanation: 'Versioning makes updates safe and reversible.'
            },
            {
              q: 'Which matters in production?',
              options: [
                'Latency and privacy',
                'Only accuracy',
                'Nothing after training',
                'Ignoring errors'
              ],
              answer: 0,
              explanation: 'Real systems must be fast, private and reliable — not just accurate.'
            }
          ]
        }
      }
    ]
  },

  /* ---------------- WORLD 7 : FRONTIERS ---------------- */
  {
    id: 'w7',
    name: 'Frontiers of AI',
    tier: 'EXPERT',
    icon: '🔭',
    color: '#db2777',
    glow: 'rgba(219, 39, 119, .3)',
    tagline: 'Multimodal models, agents, grounding and safety.',
    levels: [
      {
        id: 'w7l1',
        title: 'Multimodal AI',
        icon: '🎨',
        xp: 85,
        lesson: {
          intro: 'Multimodal models process several kinds of input — text, images and audio — in one system.',
          points: [
            'Different modalities are converted into embeddings in a shared space.',
            'The model can reason across them: describe an image or answer questions about a chart.',
            'Examples include image captioning, visual question answering and voice-driven assistants.',
            'More modalities mean richer context — and harder evaluation.'
          ],
          analogy: 'Where a text-only model reads a menu, a multimodal model can also see the photo and hear your friend\'s recommendation.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'A multimodal model can…',
              options: [
                'Only read text',
                'Process several input types such as text and images',
                'Only process sound',
                'Never use embeddings'
              ],
              answer: 1,
              explanation: 'Multi = several modalities handled together.'
            },
            {
              q: 'Asking an AI "what is in this photo?" is…',
              options: ['Visual question answering', 'Object deletion', 'Tokenization', 'Compression'],
              answer: 0,
              explanation: 'The system reasons over both the image and the question.'
            },
            {
              q: 'Why put different modalities in a shared embedding space?',
              options: [
                'So the model can relate them to each other',
                'To delete the inputs',
                'To make files smaller',
                'To avoid training'
              ],
              answer: 0,
              explanation: 'Shared representations let one model compare and combine text, images and audio.'
            },
            {
              q: 'Which is a multimodal use case?',
              options: [
                'A chatbot that also looks at your screenshots',
                'A calculator adding two numbers',
                'A spreadsheet sorting rows',
                'A text-only spellchecker'
              ],
              answer: 0,
              explanation: 'Combining screenshots with chat is a classic multimodal task.'
            }
          ]
        }
      },
      {
        id: 'w7l2',
        title: 'AI Agents',
        icon: '🤖',
        xp: 90,
        lesson: {
          intro: 'An AI agent is a model that can plan and use tools to accomplish a goal, rather than only answering a single prompt.',
          points: [
            'Typical ingredients: a language model, memory, tool access and a loop of observe → think → act.',
            'Tools can include search, calculators, code execution and databases.',
            'Agents can break a big goal into smaller steps and check results.',
            'More autonomy needs more safeguards: agents can make mistakes confidently.'
          ],
          analogy: 'A chatbot gives advice; an agent rolls up its sleeves and actually does the multi-step task.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'What mainly distinguishes an agent from a simple chatbot?',
              options: [
                'It is always faster',
                'It can plan and use tools to complete a goal',
                'It uses no model',
                'It only answers one question'
              ],
              answer: 1,
              explanation: 'Tool use plus multi-step planning is the hallmark of an agent.'
            },
            {
              q: 'Which could be a tool for an agent?',
              options: ['A search engine', 'A calculator', 'A database', 'All of the above'],
              answer: 3,
              explanation: 'Agents can call external tools to gather information or take actions.'
            },
            {
              q: 'The common agent loop is…',
              options: [
                'Observe → think → act',
                'Sleep → eat → repeat',
                'Train → delete → restart',
                'Read → forget → guess'
              ],
              answer: 0,
              explanation: 'Agents repeatedly observe results, decide, and act until the goal is met.'
            },
            {
              q: 'Why do agents need safeguards?',
              options: [
                'They can take wrong actions autonomously',
                'They have no weaknesses',
                'They never use memory',
                'They cannot make mistakes'
              ],
              answer: 0,
              explanation: 'Autonomy multiplies the impact of errors — oversight matters.'
            }
          ]
        }
      },
      {
        id: 'w7l3',
        title: 'Grounding with RAG',
        icon: '📚',
        xp: 90,
        lesson: {
          intro: 'Retrieval-Augmented Generation (RAG) gives a language model outside knowledge to draw from before it answers.',
          points: [
            'The question is embedded and used to search a vector database of documents.',
            'Relevant passages are retrieved and added to the prompt as context.',
            'The model then generates an answer grounded in those sources.',
            'Benefits: fresher information, fewer hallucinations and traceable citations.'
          ],
          analogy: 'Instead of answering from memory alone, the model is allowed to open the textbook and quote the page.'
        },
        game: {
          type: 'match',
          instruction: 'Put the RAG pipeline in order by matching each step to what it does.',
          pairs: [
            { left: '1. Embed query', right: 'Turn the question into a vector' },
            { left: '2. Search', right: 'Find similar vectors in the database' },
            { left: '3. Retrieve', right: 'Pull out the best-matching passages' },
            { left: '4. Generate', right: 'Answer using the retrieved context' },
            { left: '5. Cite', right: 'Show which source supported the answer' }
          ]
        }
      },
      {
        id: 'w7l4',
        title: 'AI Safety & the Future',
        icon: '🛡️',
        xp: 95,
        lesson: {
          intro: 'As AI systems grow more capable, making them reliable and controllable becomes as important as making them smart.',
          points: [
            'Interpretability studies why a model produced an answer, rather than trusting it blindly.',
            'Red-teaming deliberately probes systems for failures and misuse.',
            'Robustness means behaving sensibly under odd, adversarial or changing inputs.',
            'Governance, human oversight and transparency help keep AI beneficial.'
          ],
          analogy: 'Before a bridge opens, engineers stress-test it. AI needs the same kind of testing before we rely on it.'
        },
        game: {
          type: 'quiz',
          questions: [
            {
              q: 'Interpretability research tries to…',
              options: [
                'Make models bigger',
                'Understand why a model gave an answer',
                'Delete training data',
                'Remove all testing'
              ],
              answer: 1,
              explanation: 'Understanding internal behaviour builds trust and reveals hidden problems.'
            },
            {
              q: 'Red-teaming means…',
              options: [
                'Painting a model red',
                'Actively trying to find failures and misuse',
                'Training only at night',
                'Deleting the test set'
              ],
              answer: 1,
              explanation: 'Adversarial testing exposes weaknesses before deployment.'
            },
            {
              q: 'A robust model should…',
              options: [
                'Only work on perfect inputs',
                'Handle unusual or adversarial inputs sensibly',
                'Never be updated',
                'Ignore all errors'
              ],
              answer: 1,
              explanation: 'Robustness is reliability under conditions that differ from training.'
            },
            {
              q: 'Good AI governance includes…',
              options: [
                'Transparency and human oversight',
                'Hiding all limitations',
                'Skipping evaluation',
                'Ignoring users'
              ],
              answer: 0,
              explanation: 'Clear limits, oversight and accountability keep systems trustworthy.'
            }
          ]
        }
      }
    ]
  }
];

const BADGES = [
  { id: 'first', name: 'First Steps', icon: '👣', desc: 'Complete your first level', test: s => s.completedCount >= 1 },
  { id: 'five', name: 'Quick Learner', icon: '⚡', desc: 'Complete 5 levels', test: s => s.completedCount >= 5 },
  { id: 'world', name: 'World Explorer', icon: '🗺️', desc: 'Finish an entire world', test: s => s.worldsCompleted >= 1 },
  { id: 'perfect', name: 'Bullseye', icon: '🎯', desc: 'Get a perfect quiz score', test: s => s.perfectCount >= 1 },
  { id: 'streak', name: 'On a Roll', icon: '🔥', desc: 'Learn 3 days in a row', test: s => s.streak >= 3 },
  { id: 'half', name: 'Halfway Hero', icon: '🏅', desc: 'Complete 8 levels', test: s => s.completedCount >= 8 },
  { id: 'twelve', name: 'Rising Star', icon: '🌟', desc: 'Complete 12 levels', test: s => s.completedCount >= 12 },
  { id: 'twenty', name: 'Veteran', icon: '🎖️', desc: 'Complete 20 levels', test: s => s.completedCount >= 20 },
  { id: 'thirty', name: 'Scholar', icon: '📖', desc: 'Complete 30 levels', test: s => s.completedCount >= 30 },
  { id: 'forty', name: 'Expert', icon: '🧠', desc: 'Complete 40 levels', test: s => s.completedCount >= 40 },
  { id: 'fifty', name: 'Virtuoso', icon: '🌟', desc: 'Complete 50 levels', test: s => s.completedCount >= 50 },
  { id: 'world2', name: 'World Traveler', icon: '🧭', desc: 'Finish 2 worlds', test: s => s.worldsCompleted >= 2 },
  { id: 'world4', name: 'Galaxy Explorer', icon: '🌌', desc: 'Finish 4 worlds', test: s => s.worldsCompleted >= 4 },
  { id: 'world8', name: 'Curriculum Conqueror', icon: '🏛️', desc: 'Finish 8 worlds', test: s => s.worldsCompleted >= 8 },
  { id: 'master', name: 'AI Master', icon: '👑', desc: 'Complete all 52 levels', test: s => s.completedCount >= 52 }
];

const LEVEL_TITLES = [
  { min: 0, name: 'Curious Newcomer' },
  { min: 100, name: 'AI Apprentice' },
  { min: 250, name: 'Data Explorer' },
  { min: 450, name: 'Model Builder' },
  { min: 700, name: 'Neural Novice' },
  { min: 950, name: 'Deep Diver' },
  { min: 1200, name: 'Prompt Wizard' },
  { min: 1500, name: 'AI Master' },
  { min: 1800, name: 'AI Specialist' },
  { min: 2100, name: 'AI Innovator' },
  { min: 2400, name: 'AI Legend' },
  { min: 2800, name: 'Deep Learning Architect' },
  { min: 3200, name: 'AI Systems Engineer' },
  { min: 3700, name: 'Grandmaster' }
];
