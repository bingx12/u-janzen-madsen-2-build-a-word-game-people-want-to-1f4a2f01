// The forge's dictionary: every word the game accepts, plus what each letter is worth.
// Words are plain common English, mostly 3 to 7 letters, written for this game. A forged
// word must appear here, so the list is wide on short words (the ones a 9-tile rack can
// actually spell).

/** Points each letter earns when forged; rare letters are the ones worth welding on. */
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

/** A weld on one of these letters is a master weld: the letter is worth 8 or more. */
export const MASTER_LETTERS = new Set(['J', 'Q', 'X', 'Z']);

/** How many of each letter the tile bag holds; drawn without replacement, refilled when empty. */
export const BAG_COUNTS = {
  A: 9, B: 2, C: 2, D: 4, E: 12, F: 2, G: 3, H: 2, I: 9, J: 1, K: 1, L: 4, M: 2,
  N: 6, O: 8, P: 2, Q: 1, R: 6, S: 4, T: 6, U: 4, V: 2, W: 2, X: 1, Y: 2, Z: 1,
};

const WORDS_3 = [
  'act', 'add', 'age', 'ago', 'aid', 'aim', 'air', 'all', 'and', 'ant', 'ape', 'app', 'arc',
  'arm', 'art', 'ash', 'ask', 'ate', 'axe', 'bad', 'bag', 'bar', 'bat', 'bay', 'bed', 'bee',
  'beg', 'bet', 'bib', 'big', 'bin', 'bit', 'bow', 'box', 'boy', 'bud', 'bug', 'bun', 'bus',
  'but', 'buy', 'cab', 'can', 'cap', 'car', 'cat', 'cod', 'cog', 'cop', 'cow', 'cry', 'cub',
  'cue', 'cup', 'cut', 'dab', 'dad', 'dam', 'day', 'den', 'dew', 'did', 'die', 'dig', 'dim',
  'dip', 'dog', 'dot', 'dry', 'due', 'dug', 'ear', 'eat', 'eel', 'egg', 'ego', 'elf', 'elk',
  'elm', 'end', 'era', 'eve', 'eye', 'fan', 'far', 'fat', 'fax', 'fed', 'fee', 'few', 'fig',
  'fin', 'fir', 'fit', 'fix', 'flu', 'fly', 'fog', 'for', 'fox', 'fun', 'fur', 'gap', 'gas',
  'gem', 'get', 'gig', 'gin', 'god', 'got', 'gum', 'gun', 'gut', 'guy', 'gym', 'ham', 'has',
  'hat', 'hay', 'hen', 'her', 'hey', 'hid', 'him', 'hip', 'his', 'hit', 'hog', 'hop', 'hot',
  'how', 'hub', 'hue', 'hug', 'hum', 'hut', 'ice', 'icy', 'ill', 'ink', 'inn', 'ion', 'jam',
  'jar', 'jaw', 'jay', 'jet', 'job', 'jog', 'joy', 'jug', 'jut', 'key', 'kid', 'kin', 'kit',
  'lab', 'lad', 'lag', 'lap', 'law', 'lay', 'leg', 'let', 'lid', 'lie', 'lip', 'lit', 'log',
  'lot', 'low', 'mad', 'man', 'map', 'mat', 'may', 'men', 'met', 'mix', 'mob', 'mom', 'mud',
  'mug', 'nap', 'net', 'new', 'nil', 'nod', 'nor', 'not', 'now', 'nut', 'oak', 'oar', 'oat',
  'odd', 'off', 'oil', 'old', 'one', 'opt', 'orb', 'ore', 'our', 'out', 'owl', 'own', 'pad',
  'pal', 'pan', 'par', 'pat', 'paw', 'pay', 'pea', 'pen', 'pet', 'pie', 'pig', 'pin', 'pit',
  'pod', 'pop', 'pot', 'pry', 'pub', 'pun', 'pup', 'put', 'rag', 'ram', 'ran', 'rap', 'rat',
  'raw', 'ray', 'red', 'rib', 'rid', 'rig', 'rim', 'rip', 'rob', 'rod', 'rot', 'row', 'rub',
  'rug', 'rum', 'run', 'sad', 'sap', 'sat', 'saw', 'say', 'sea', 'see', 'set', 'sew', 'she',
  'shy', 'sin', 'sip', 'sir', 'sit', 'six', 'ski', 'sky', 'sob', 'son', 'sop', 'sow', 'soy',
  'spa', 'spy', 'sub', 'sun', 'tab', 'tag', 'tan', 'tap', 'tar', 'tea', 'ten', 'the', 'tie',
  'tin', 'tip', 'toe', 'ton', 'top', 'tow', 'toy', 'try', 'tub', 'tug', 'two', 'use', 'van',
  'vat', 'vet', 'via', 'vow', 'wad', 'wag', 'war', 'was', 'wax', 'way', 'web', 'wed', 'wet',
  'who', 'why', 'win', 'wit', 'woe', 'won', 'wow', 'yak', 'yam', 'yap', 'yaw', 'yea', 'yes',
  'yet', 'you', 'zap', 'zen', 'zip', 'zoo',
];

const WORDS_4 = [
  'able', 'acid', 'aged', 'also', 'area', 'army', 'away', 'baby', 'back', 'bake', 'ball',
  'band', 'bank', 'bare', 'bark', 'barn', 'base', 'bath', 'beam', 'bean', 'bear', 'beat',
  'been', 'beer', 'bell', 'belt', 'bend', 'bent', 'best', 'beta', 'bike', 'bill', 'bird',
  'bite', 'blew', 'blow', 'blue', 'boar', 'boat', 'body', 'boil', 'bold', 'bolt', 'bomb',
  'bond', 'bone', 'book', 'boom', 'boot', 'bore', 'born', 'boss', 'both', 'bowl', 'bulk',
  'bull', 'bump', 'burn', 'bury', 'bush', 'busy', 'cake', 'calm', 'came', 'camp', 'cane',
  'cape', 'card', 'care', 'cart', 'case', 'cash', 'cast', 'cave', 'cell', 'chap', 'chat',
  'chef', 'chew', 'chin', 'chip', 'chop', 'city', 'clan', 'clap', 'claw', 'clay', 'clip',
  'club', 'clue', 'coal', 'coat', 'code', 'coin', 'cold', 'colt', 'come', 'cook', 'cool',
  'cope', 'copy', 'cord', 'core', 'cork', 'corn', 'cost', 'cozy', 'crab', 'crew', 'crib',
  'crop', 'crow', 'cube', 'cure', 'curl', 'cute', 'dame', 'damp', 'dare', 'dark', 'dart',
  'dash', 'data', 'date', 'dawn', 'dead', 'deal', 'dear', 'debt', 'deck', 'deed', 'deep',
  'deer', 'demo', 'dent', 'desk', 'dial', 'dice', 'died', 'diet', 'digs', 'dime', 'dine',
  'dirt', 'dish', 'dive', 'dock', 'does', 'doll', 'done', 'door', 'dose', 'dot', 'dove',
  'down', 'drag', 'draw', 'drew', 'drip', 'drop', 'drum', 'duck', 'dude', 'dull', 'dumb',
  'dump', 'dust', 'duty', 'each', 'eager', 'eagle', 'early', 'earn', 'earth', 'ease',
  'east', 'easy', 'echo', 'edge', 'edit', 'else', 'emit', 'empty', 'end', 'enemy', 'enjoy',
  'enter', 'entry', 'equal', 'era', 'error', 'essay', 'even', 'event', 'ever', 'every',
  'exact', 'exam', 'exist', 'exit', 'face', 'fact', 'fade', 'fail', 'fair', 'faith', 'fall',
  'false', 'fame', 'far', 'farm', 'fast', 'fate', 'fear', 'feat', 'feed', 'feel', 'feet',
  'fell', 'felt', 'fence', 'ferry', 'fetch', 'fever', 'few', 'field', 'fierce', 'fight',
  'file', 'fill', 'film', 'final', 'find', 'fine', 'finger', 'finish', 'fire', 'firm',
  'first', 'fish', 'fit', 'five', 'fix', 'flag', 'flame', 'flash', 'flat', 'flew', 'flex',
  'flight', 'float', 'flood', 'floor', 'flour', 'flow', 'fluid', 'fly', 'focus', 'fog',
  'fold', 'folk', 'follow', 'fond', 'food', 'fool', 'foot', 'for', 'force', 'forest',
  'forget', 'fork', 'form', 'fort', 'forth', 'fortune', 'forward', 'found', 'frame', 'free',
  'freeze', 'fresh', 'friend', 'from', 'front', 'frost', 'fruit', 'fuel', 'full', 'fun',
  'fund', 'funny', 'fur', 'fury', 'gain', 'game', 'gap', 'garden', 'gas', 'gate', 'gather',
  'gave', 'gear', 'gene', 'general', 'gentle', 'get', 'gift', 'girl', 'give', 'glad',
  'glass', 'gleam', 'glide', 'global', 'glory', 'glove', 'glow', 'glue', 'goal', 'goat',
  'god', 'gold', 'golf', 'gone', 'good', 'got', 'govern', 'grab', 'grace', 'grade', 'grain',
  'grand', 'grant', 'grape', 'graph', 'grasp', 'grass', 'grave', 'gray', 'great', 'greed',
  'green', 'greet', 'grey', 'grid', 'grief', 'grin', 'grind', 'grip', 'ground', 'group',
  'grow', 'growth', 'guard', 'guess', 'guest', 'guide', 'guild', 'guilt', 'guitar', 'gun',
  'gut', 'guy', 'habit', 'hair', 'half', 'hall', 'hand', 'handle', 'hang', 'happy', 'hard',
  'harm', 'harp', 'hat', 'hate', 'have', 'hawk', 'hay', 'hazard', 'head', 'heal', 'health',
  'hear', 'heart', 'heat', 'heavy', 'hedge', 'heel', 'height', 'held', 'hell', 'hello',
  'help', 'hence', 'her', 'herb', 'here', 'hero', 'hers', 'hey', 'hidden', 'hide', 'high',
  'hill', 'hint', 'hire', 'his', 'history', 'hit', 'hobby', 'hold', 'hole', 'holiday',
  'hollow', 'holy', 'home', 'honest', 'honor', 'hook', 'hope', 'horn', 'horse', 'host',
  'hotel', 'hour', 'house', 'how', 'huge', 'human', 'humor', 'hunt', 'hurry', 'hurt',
  'husband', 'hut', 'ice', 'icon', 'idea', 'ideal', 'idle', 'if', 'ignore', 'ill', 'image',
  'imagine', 'impact', 'imply', 'import', 'in', 'inch', 'income', 'indeed', 'index', 'indoor',
  'infant', 'inform', 'ink', 'inner', 'input', 'insect', 'inside', 'insight', 'inspire',
  'install', 'instance', 'instead', 'intend', 'intent', 'into', 'invite', 'involve', 'iron',
  'island', 'issue', 'it', 'item', 'its', 'itself', 'jacket', 'jail', 'jam', 'jar', 'jaw',
  'jazz', 'jeans', 'jet', 'jewel', 'job', 'join', 'joint', 'joke', 'joy', 'judge', 'juice',
  'july', 'jump', 'june', 'jungle', 'junior', 'just', 'keen', 'keep', 'key', 'kick', 'kid',
  'kill', 'kind', 'king', 'kiss', 'kitchen', 'knee', 'knife', 'knock', 'know', 'lab', 'label',
  'labor', 'lack', 'ladder', 'lady', 'lake', 'lamp', 'land', 'lane', 'language', 'lap',
  'large', 'largely', 'laser', 'last', 'late', 'later', 'laugh', 'launch', 'law', 'lawn',
  'lawyer', 'lay', 'layer', 'lazy', 'lead', 'leader', 'leaf', 'league', 'lean', 'learn',
  'least', 'leather', 'leave', 'lecture', 'left', 'leg', 'legal', 'lemon', 'lend', 'length',
  'lens', 'less', 'lesson', 'let', 'letter', 'level', 'library', 'lid', 'lie', 'life',
  'lift', 'light', 'like', 'likely', 'limit', 'line', 'link', 'lion', 'lip', 'liquid',
  'list', 'listen', 'little', 'live', 'load', 'loan', 'local', 'locate', 'lock', 'log',
  'logic', 'lonely', 'long', 'look', 'loose', 'lord', 'lose', 'loss', 'lost', 'lot', 'loud',
  'love', 'low', 'luck', 'lunch', 'lung', 'machine', 'mad', 'magic', 'mail', 'main', 'major',
  'make', 'male', 'mall', 'man', 'manage', 'manner', 'many', 'map', 'march', 'mark',
  'market', 'marry', 'mask', 'mass', 'master', 'match', 'mate', 'math', 'matter', 'may',
  'maybe', 'mayor', 'meal', 'mean', 'meant', 'measure', 'meat', 'media', 'medical',
  'medium', 'meet', 'member', 'memory', 'mental', 'mention', 'menu', 'mere', 'merely',
  'mess', 'metal', 'method', 'middle', 'might', 'mild', 'mile', 'milk', 'mill', 'mind',
  'mine', 'minor', 'minute', 'mirror', 'miss', 'mistake', 'mix', 'mode', 'model', 'modern',
  'mom', 'moment', 'money', 'month', 'mood', 'moon', 'moral', 'more', 'morning', 'most',
  'mother', 'motion', 'motor', 'mount', 'mouse', 'mouth', 'move', 'movie', 'much', 'mud',
  'multiple', 'murder', 'music', 'must', 'mutual', 'my', 'myself', 'nail', 'name', 'narrow',
  'nation', 'native', 'natural', 'nature', 'near', 'nearly', 'neat', 'neck', 'need', 'needle',
  'negative', 'neighbor', 'neither', 'nerve', 'net', 'network', 'never', 'new', 'news', 'next',
  'nice', 'night', 'no', 'noble', 'nod', 'noise', 'none', 'noon', 'nor', 'normal', 'north',
  'nose', 'not', 'note', 'nothing', 'notice', 'notion', 'novel', 'now', 'nuclear', 'number',
  'nurse', 'nut', 'oak', 'object', 'obvious', 'occasion', 'ocean', 'odd', 'of', 'off',
  'offer', 'office', 'officer', 'often', 'oil', 'old', 'on', 'once', 'one', 'only', 'onto',
  'open', 'operate', 'opinion', 'oppose', 'option', 'or', 'orange', 'order', 'ordinary',
  'organ', 'origin', 'other', 'ought', 'our', 'out', 'outcome', 'outer', 'output', 'outside',
  'oven', 'over', 'own', 'owner', 'pace', 'pack', 'page', 'pain', 'paint', 'pair', 'palace',
  'pale', 'pan', 'panel', 'paper', 'parent', 'park', 'part', 'party', 'pass', 'past', 'path',
  'patient', 'pattern', 'pay', 'peace', 'peak', 'pen', 'pencil', 'people', 'pepper', 'per',
  'perfect', 'perform', 'perhaps', 'period', 'person', 'pet', 'phase', 'phone', 'photo',
  'phrase', 'physical', 'piano', 'pick', 'picture', 'piece', 'pig', 'pile', 'pilot', 'pin',
  'pink', 'pint', 'pipe', 'pitch', 'place', 'plain', 'plan', 'plane', 'planet', 'plant',
  'plate', 'play', 'player', 'please', 'plenty', 'plot', 'plus', 'pocket', 'poem', 'poet',
  'point', 'pole', 'police', 'policy', 'polite', 'pool', 'poor', 'pop', 'popular', 'port',
  'pose', 'position', 'positive', 'possess', 'post', 'pot', 'potato', 'pound', 'pour',
  'powder', 'power', 'practical', 'praise', 'pray', 'precise', 'predict', 'prefer', 'prepare',
  'present', 'president', 'press', 'pressure', 'pretty', 'prevent', 'price', 'pride',
  'priest', 'primary', 'prime', 'print', 'prior', 'prison', 'private', 'prize', 'probably',
  'problem', 'process', 'produce', 'product', 'profile', 'profit', 'program', 'project',
  'promise', 'prompt', 'proof', 'proper', 'propose', 'protect', 'proud', 'prove', 'provide',
  'public', 'pull', 'pulse', 'pump', 'pupil', 'pure', 'purpose', 'push', 'put', 'quality',
  'quarter', 'queen', 'question', 'quick', 'quiet', 'quite', 'race', 'radio', 'rail', 'rain',
  'raise', 'range', 'rank', 'rapid', 'rare', 'rate', 'rather', 'raw', 'reach', 'react',
  'read', 'ready', 'real', 'realize', 'really', 'reason', 'receive', 'recent', 'recipe',
  'record', 'red', 'reduce', 'refer', 'reflect', 'reform', 'refuse', 'regard', 'region',
  'regret', 'regular', 'reject', 'relate', 'relax', 'release', 'relief', 'remain', 'remark',
  'remember', 'remind', 'remote', 'remove', 'rent', 'repair', 'repeat', 'replace', 'reply',
  'report', 'represent', 'require', 'rescue', 'research', 'reserve', 'resist', 'resolve',
  'resort', 'respect', 'respond', 'rest', 'result', 'retain', 'retire', 'return', 'reveal',
  'revenue', 'review', 'reward', 'rice', 'rich', 'ride', 'right', 'ring', 'rise', 'risk',
  'river', 'road', 'rock', 'role', 'roll', 'roof', 'room', 'root', 'rope', 'rough', 'round',
  'route', 'row', 'royal', 'rub', 'rude', 'rug', 'rule', 'run', 'rural', 'rush', 'sad',
  'safe', 'sail', 'salad', 'sale', 'salt', 'same', 'sample', 'sand', 'satellite', 'satisfy',
  'sauce', 'save', 'say', 'scale', 'scan', 'scar', 'scare', 'scene', 'scent', 'scheme',
  'school', 'science', 'scope', 'score', 'scrap', 'scream', 'screen', 'script', 'sea',
  'search', 'season', 'seat', 'second', 'secret', 'section', 'secure', 'see', 'seed', 'seek',
  'seem', 'select', 'self', 'sell', 'send', 'senior', 'sense', 'sentence', 'separate',
  'series', 'serious', 'serve', 'service', 'session', 'set', 'settle', 'seven', 'several',
  'severe', 'shade', 'shadow', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp', 'she',
  'sheep', 'sheet', 'shelf', 'shell', 'shield', 'shift', 'shine', 'ship', 'shirt', 'shock',
  'shoe', 'shoot', 'shop', 'shore', 'short', 'shot', 'should', 'shoulder', 'shout', 'show',
  'shower', 'shut', 'sick', 'side', 'sight', 'sign', 'signal', 'silent', 'silk', 'silly',
  'silver', 'similar', 'simple', 'since', 'sing', 'single', 'sink', 'sir', 'sister', 'sit',
  'site', 'situate', 'six', 'size', 'ski', 'skill', 'skin', 'skirt', 'sky', 'sleep', 'slice',
  'slide', 'slight', 'slim', 'slip', 'slope', 'slow', 'small', 'smart', 'smell', 'smile',
  'smoke', 'smooth', 'snake', 'snow', 'so', 'soap', 'social', 'society', 'sock', 'soft',
  'soil', 'solar', 'soldier', 'solid', 'solve', 'some', 'son', 'song', 'soon', 'sorry',
  'sort', 'soul', 'sound', 'soup', 'source', 'south', 'space', 'spare', 'spark', 'speak',
  'special', 'specific', 'speech', 'speed', 'spell', 'spend', 'sphere', 'spill', 'spin',
  'spirit', 'split', 'spoke', 'sport', 'spot', 'spray', 'spread', 'spring', 'square',
  'stable', 'staff', 'stage', 'stair', 'stand', 'star', 'start', 'state', 'station', 'stay',
  'steady', 'steal', 'steam', 'steel', 'steep', 'steer', 'stem', 'step', 'stick', 'still',
  'sting', 'stir', 'stock', 'stomach', 'stone', 'stood', 'stop', 'store', 'storm', 'story',
  'stove', 'straight', 'strange', 'strap', 'straw', 'stream', 'street', 'stress', 'stretch',
  'strict', 'strike', 'string', 'strip', 'stroke', 'strong', 'struck', 'structure', 'struggle',
  'student', 'studio', 'study', 'stuff', 'stupid', 'style', 'subject', 'submit', 'substance',
  'subtle', 'suburb', 'succeed', 'such', 'sudden', 'suffer', 'sugar', 'suggest', 'suit',
  'summer', 'sun', 'super', 'supply', 'support', 'suppose', 'sure', 'surface', 'surprise',
  'surround', 'survey', 'survive', 'suspect', 'sustain', 'swear', 'sweep', 'sweet', 'swim',
  'swing', 'switch', 'symbol', 'system', 'table', 'tail', 'take', 'tale', 'talk', 'tall',
  'tank', 'tap', 'tape', 'target', 'task', 'taste', 'tax', 'tea', 'teach', 'team', 'tear',
  'technical', 'tell', 'temper', 'temple', 'tend', 'tennis', 'tent', 'term', 'terrible',
  'test', 'text', 'than', 'thank', 'that', 'the', 'their', 'them', 'theme', 'then', 'theory',
  'there', 'these', 'they', 'thick', 'thin', 'thing', 'think', 'third', 'this', 'thorough',
  'those', 'though', 'thought', 'thread', 'threat', 'three', 'throat', 'through', 'throw',
  'thumb', 'thus', 'ticket', 'tide', 'tie', 'tight', 'till', 'time', 'tin', 'tiny', 'tip',
  'tire', 'title', 'to', 'toast', 'today', 'toe', 'together', 'toilet', 'token', 'told',
  'tomato', 'tomorrow', 'tone', 'tongue', 'tonight', 'too', 'tool', 'tooth', 'top', 'topic',
  'total', 'touch', 'tough', 'tour', 'toward', 'towel', 'tower', 'town', 'toy', 'trace',
  'track', 'trade', 'traffic', 'train', 'transfer', 'trap', 'travel', 'tray', 'treat',
  'tree', 'trend', 'trial', 'tribe', 'trick', 'trip', 'troop', 'trouble', 'truck', 'true',
  'truly', 'trunk', 'trust', 'truth', 'try', 'tube', 'tune', 'tunnel', 'turn', 'twice',
  'twin', 'two', 'type', 'typical', 'ugly', 'ultimate', 'unable', 'uncle', 'under',
  'understand', 'unfair', 'unhappy', 'uniform', 'union', 'unique', 'unit', 'united',
  'universe', 'unknown', 'unless', 'until', 'up', 'upon', 'upper', 'upset', 'urban', 'urge',
  'us', 'use', 'used', 'useful', 'user', 'usual', 'vacation', 'valley', 'valuable', 'value',
  'van', 'various', 'vary', 'vast', 'vegetable', 'vehicle', 'venture', 'verb', 'version',
  'very', 'vessel', 'veteran', 'via', 'victim', 'video', 'view', 'village', 'violin',
  'virtual', 'virus', 'visible', 'vision', 'visit', 'visual', 'voice', 'volcano', 'volume',
  'vote', 'wage', 'wait', 'wake', 'walk', 'wall', 'wander', 'want', 'war', 'warm', 'warn',
  'wash', 'waste', 'watch', 'water', 'wave', 'way', 'weak', 'wealth', 'weapon', 'wear',
  'weather', 'web', 'wedding', 'week', 'weekend', 'weigh', 'weird', 'welcome', 'well',
  'west', 'wet', 'whale', 'what', 'wheel', 'when', 'where', 'which', 'while', 'whisper',
  'white', 'who', 'whole', 'whom', 'whose', 'why', 'wide', 'widely', 'wife', 'wild', 'will',
  'win', 'wind', 'window', 'wine', 'wing', 'winner', 'winter', 'wipe', 'wire', 'wisdom',
  'wise', 'wish', 'with', 'within', 'without', 'witness', 'wolf', 'woman', 'wonder',
  'wood', 'wooden', 'word', 'work', 'worker', 'world', 'worry', 'worth', 'would', 'wound',
  'wrap', 'write', 'writer', 'wrong', 'yard', 'year', 'yellow', 'yes', 'yesterday', 'yet',
  'yield', 'you', 'young', 'your', 'youth', 'zero', 'zone', 'zoo',
];

/** Every accepted word, lower case, as one set for O(1) lookup (built at the file's end). */
export const WORD_SET = new Set();

/** The full list, for the play-test and the shot autopilot to pick words from. */
export const ALL_WORDS = []; // filled at the file's end, once every list exists

/** True when `word` (any case, at least 3 letters) is in the forge's dictionary. */
export function isWord(word) {
  if (typeof word !== 'string' || word.length < 3) return false;
  return WORD_SET.has(word.toLowerCase());
}

/** True when `word` can be spelled from the given rack letters, each tile used once. */
export function canSpell(word, rackLetters) {
  const pool = [...rackLetters];
  for (const letter of word.toUpperCase()) {
    const at = pool.indexOf(letter);
    if (at === -1) return false;
    pool.splice(at, 1);
  }
  return true;
}

/** Points of a word from its letters alone, before any weld or combo. */
export function basePoints(word) {
  let total = 0;
  for (const letter of word.toUpperCase()) total += LETTER_VALUES[letter] ?? 0;
  return total;
}

/** Forge vocabulary: the words the game is about, so they are always accepted. */
const WORDS_THEME = [
  'forge', 'forged', 'forges', 'weld', 'welds', 'anvil', 'smith', 'ember', 'embers',
  'flame', 'flames', 'hammer', 'iron', 'steel', 'chain', 'chains', 'spark', 'sparks',
  'heat', 'molten', 'metal', 'metals', 'furnace', 'bellows', 'tongs', 'ingot', 'ingots',
  'ore', 'ores', 'coal', 'coals', 'ash', 'ashes', 'glow', 'glows', 'fire', 'fires',
  'craft', 'crafts', 'maker', 'makers', 'blade', 'blades', 'sword', 'swords', 'shield',
  'armor', 'brass', 'bronze', 'copper', 'silver', 'gold', 'golden', 'tin', 'lead', 'zinc',
  'clink', 'clang', 'spark', 'strike', 'strikes', 'smelt', 'smelts', 'cast', 'casts',
  'mould', 'mold', 'quench', 'temper', 'harden', 'shine', 'shines', 'polish', 'grind',
  'grinds', 'file', 'files', 'vise', 'anvils', 'smithy', 'smiths', 'works', 'workshop',
];

// Build the dictionary once every list above exists: short words, long words, forge words.
for (const word of [...WORDS_3, ...WORDS_4, ...WORDS_THEME]) WORD_SET.add(word);
for (const word of WORD_SET) ALL_WORDS.push(word);
