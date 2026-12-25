// Complete structured data for "The Lost Manuscript of Nalanda" Interactive Roadmap Studio
window.NALANDA_DATA = {
  meta: {
    title: "The Lost Manuscript of Nalanda",
    subtitle: "Top-Down 2D · Hand-Painted 2D · Mystery & Puzzle",
    genre: "2D Adventure, Mystery and Puzzle",
    engine: "Unity 6",
    language: "C#",
    platforms: "Android & Windows PC",
    duration: "6 Months",
    team: "2 Members",
    firstMilestone: "A playable character walks around Nalanda, meets a scholar and receives the first investigation quest."
  },

  features: [
    { name: "Player movement", desc: "Move in four directions", cat: "Core", icon: "compass" },
    { name: "NPC interaction", desc: "Talk with scholars and other characters", cat: "Narrative", icon: "users" },
    { name: "Dialogue system", desc: "Show conversations and choices", cat: "Narrative", icon: "message" },
    { name: "Inventory", desc: "Collect and manage clues and objects", cat: "Systems", icon: "bag" },
    { name: "Journal", desc: "Store discovered information", cat: "Narrative", icon: "book" },
    { name: "Quest system", desc: "Show objectives and progress", cat: "Systems", icon: "scroll" },
    { name: "Puzzle system", desc: "Solve logic, maths and astronomy puzzles", cat: "Puzzles", icon: "sparkles" },
    { name: "Investigation", desc: "Search objects and locations", cat: "Puzzles", icon: "search" },
    { name: "Manuscript analysis", desc: "Compare pages and identify inconsistencies", cat: "Puzzles", icon: "layers" },
    { name: "Level progression", desc: "Unlock new areas", cat: "Core", icon: "key" },
    { name: "Save system", desc: "Save player progress", cat: "Systems", icon: "save" },
    { name: "Audio system", desc: "Background music and sound effects", cat: "Polish", icon: "music" },
    { name: "UI system", desc: "Main menu, pause, settings and quest screens", cat: "Polish", icon: "layout" }
  ],

  levels: [
    {
      num: 1,
      title: "The University Courtyard",
      difficulty: "Beginner",
      diffClass: "diff-beginner",
      scene: "Scene_01_Courtyard",
      image: "assets/images/hero-nalanda.jpg",
      month: 3,
      summary: "Step into the sunlit terracotta courtyards of ancient Nalanda, meet your first scholar, and uncover the spark of the mystery.",
      objectives: [
        "Introduce the main character and Nalanda.",
        "Learn movement and camera control.",
        "Talk to the first scholar.",
        "Find the first clue near the courtyard.",
        "Unlock the university library."
      ],
      skills: ["Movement", "Collision", "NPC interaction", "Dialogue"]
    },
    {
      num: 2,
      title: "The Ancient Library",
      difficulty: "Beginner–Intermediate",
      diffClass: "diff-beg-int",
      scene: "Scene_02_Library",
      image: "assets/images/level2-library.jpg",
      month: 3,
      summary: "Search towering carved shelves and lantern-lit desks to gather fragments and realize an irreplaceable page has vanished.",
      objectives: [
        "Search bookshelves and desks.",
        "Collect manuscript fragments.",
        "Introduce inventory and journal.",
        "Find a hidden message.",
        "Discover that a manuscript page is missing."
      ],
      skills: ["Inventory", "Object interaction", "Item collection", "Quest tracking"]
    },
    {
      num: 3,
      title: "The Mathematics Hall",
      difficulty: "Intermediate",
      diffClass: "diff-intermediate",
      scene: "Scene_03_MathematicsHall",
      image: "assets/images/level3-math-hall.svg",
      month: 3,
      summary: "Confer with the mathematics scholar and decode sacred numerical patterns to unseal a locked archive room.",
      objectives: [
        "Meet a mathematics scholar.",
        "Solve number and pattern puzzles.",
        "Unlock a locked storage room.",
        "Find another manuscript clue."
      ],
      skills: ["Puzzle logic", "UI-based questions", "Conditions", "Puzzle validation"]
    },
    {
      num: 4,
      title: "The Astronomy Hall",
      difficulty: "Intermediate",
      diffClass: "diff-intermediate",
      scene: "Scene_04_AstronomyHall",
      image: "assets/images/level4-astronomy.jpg",
      month: 4,
      summary: "Beneath an indigo dome of painted constellations, align star patterns to reveal directions to a hidden chamber.",
      objectives: [
        "Explore an astronomy room.",
        "Learn about stars and constellations through the story.",
        "Solve a star-pattern puzzle.",
        "Discover a clue pointing towards a secret chamber."
      ],
      skills: ["Puzzle sequencing", "Object states", "Level unlocking", "Event handling"]
    },
    {
      num: 5,
      title: "The Secret Chamber",
      difficulty: "Advanced",
      diffClass: "diff-advanced",
      scene: "Scene_05_SecretChamber",
      image: "assets/images/level5-secret-chamber.jpg",
      month: 4,
      summary: "Descend behind shifted sandstone walls, decipher ancient inscriptions, and unearth proof of a forged page.",
      objectives: [
        "Find a hidden entrance.",
        "Investigate ancient inscriptions.",
        "Combine collected clues.",
        "Solve a multi-stage logic puzzle.",
        "Discover evidence of a forged manuscript page."
      ],
      skills: ["Multi-step puzzles", "Clue combinations", "Scene transitions", "Complex quest logic"]
    },
    {
      num: 6,
      title: "The Final Investigation",
      difficulty: "Advanced",
      diffClass: "diff-advanced",
      scene: "Scene_06_FinalInvestigation",
      image: "assets/images/level6-investigation.jpg",
      month: 5,
      summary: "Revisit Nalanda’s scholars, inspect every manuscript page side by side, expose the forgery, and reveal the truth.",
      objectives: [
        "Revisit important characters.",
        "Compare manuscript pages.",
        "Identify inconsistencies and the forged page.",
        "Make the final investigation decision.",
        "Reveal the mystery and complete the game."
      ],
      skills: ["Evidence comparison", "Branching dialogue", "Final quest logic", "Game completion"]
    }
  ],

  // 14-step learning skill tree with tier + prerequisites
  learningOrder: [
    { order: 1, topic: "Unity Editor basics", why: "Create and manage the project", phase: "Month 1", tier: 0, deps: [] },
    { order: 2, topic: "C# fundamentals", why: "Write game logic", phase: "Month 1", tier: 0, deps: [] },
    { order: 14, topic: "Git and GitHub", why: "Team collaboration and version control", phase: "Month 1+", tier: 0, deps: [] },

    { order: 3, topic: "2D sprites and sorting", why: "Display characters and environments", phase: "Month 1", tier: 1, deps: [1] },
    { order: 4, topic: "Tilemap and Tile Palette", why: "Build the university world", phase: "Month 1", tier: 1, deps: [3] },
    { order: 5, topic: "Rigidbody2D and Collider2D", why: "Movement and collision", phase: "Month 1", tier: 1, deps: [1, 2] },
    { order: 6, topic: "Animator", why: "Character animations", phase: "Month 1–3", tier: 1, deps: [3] },

    { order: 7, topic: "Unity Input System", why: "Keyboard and mobile controls", phase: "Month 1–2", tier: 2, deps: [5] },
    { order: 8, topic: "Raycasting / trigger detection", why: "Detect nearby objects", phase: "Month 2", tier: 2, deps: [5] },
    { order: 9, topic: "Canvas and UI", why: "Menus, dialogue and inventory", phase: "Month 2", tier: 2, deps: [1, 2] },
    { order: 10, topic: "C# events and ScriptableObjects", why: "Organize game systems", phase: "Month 2", tier: 2, deps: [2] },

    { order: 11, topic: "Scene management", why: "Move between levels", phase: "Month 3", tier: 3, deps: [8, 10] },
    { order: 12, topic: "Saving and loading", why: "Store player progress", phase: "Month 4", tier: 3, deps: [10, 11] },
    { order: 13, topic: "Audio and optimization", why: "Finish and polish the game", phase: "Month 5–6", tier: 3, deps: [9, 11] }
  ],

  tools: [
    {
      name: "Unity 6",
      role: "Game Engine",
      badge: "Core",
      desc: "Main environment for creating the 2D game, scenes, UI and gameplay. Use the 2D template and standard 2D renderer.",
      url: "https://unity.com/download",
      linkLabel: "Download Unity",
      color: "#d9a441"
    },
    {
      name: "C#",
      role: "Programming Language",
      badge: "Core",
      desc: "Used for movement, dialogue, puzzles, inventory and game logic.",
      url: "https://learn.microsoft.com/en-us/dotnet/csharp/",
      linkLabel: "C# Documentation",
      color: "#7f9cf5"
    },
    {
      name: "Krita",
      role: "2D Artwork",
      badge: "Art",
      desc: "Create and edit hand-painted characters, backgrounds and objects.",
      url: "https://krita.org/",
      linkLabel: "Visit Krita",
      color: "#e07a5f"
    },
    {
      name: "Tiled",
      role: "Map Editor (Optional)",
      badge: "Optional",
      desc: "An alternative map editor. For this project, Unity Tilemap is enough, so Tiled is not required.",
      url: "https://www.mapeditor.org/",
      linkLabel: "Tiled Website",
      color: "#3f7d78"
    },
    {
      name: "Git & GitHub",
      role: "Version Control & Collaboration",
      badge: "Team",
      desc: "Track code changes, manage branches and work with teammates safely.",
      url: "https://github.com/",
      linkLabel: "Open GitHub",
      color: "#c8b6ff"
    }
  ],

  bonusResources: [
    { name: "Unity Learn", desc: "Free official tutorials for 2D, Tilemap, C#, UI & Animation.", url: "https://learn.unity.com/", category: "Learning" },
    { name: "Unity Documentation (6000.0)", desc: "Official manual & Scripting API for Unity 6.", url: "https://docs.unity3d.com/Manual/index.html", category: "Learning" },
    { name: "Visual Studio Code", desc: "Lightweight C# editor with Unity C# Dev Kit extension.", url: "https://code.visualstudio.com/", category: "IDEs" },
    { name: "Visual Studio Community", desc: "Full-featured Windows IDE recommended for Unity C#.", url: "https://visualstudio.microsoft.com/vs/community/", category: "IDEs" },
    { name: "Freesound", desc: "Creative Commons ambient sounds, footsteps & library foley.", url: "https://freesound.org/", category: "Audio" },
    { name: "OpenGameArt", desc: "Community sprites, UI icons & royalty-free music for placeholders.", url: "https://opengameart.org/", category: "Assets" },
    { name: "Kenney Assets", desc: "Clean placeholder UI & sound packs while hand-painted art is in progress.", url: "https://kenney.nl/assets", category: "Assets" },
    { name: "Itch.io 2D Assets", desc: "Hand-painted cozy reference packs and indie game inspiration.", url: "https://itch.io/game-assets/tag-2d", category: "Assets" },
    { name: "Mixkit Audio", desc: "Free music tracks and UI SFX for prototypes & trailers.", url: "https://mixkit.co/free-sound-effects/", category: "Audio" },
    { name: "GitHub Desktop", desc: "Beginner-friendly visual Git client for non-programmers & artists.", url: "https://desktop.github.com/", category: "Team" }
  ],

  unitySystems: [
    "Tilemap, Tilemap Collider 2D and Composite Collider 2D",
    "Rigidbody2D and BoxCollider2D",
    "Animator and Animation Controller",
    "Cinemachine for the camera",
    "Input System for keyboard and touch",
    "ScriptableObjects for dialogue, quests and puzzle data",
    "PlayerPrefs for simple settings; JSON / structured save system for game progress"
  ],

  roadmap: [
    {
      month: 1,
      title: "Foundation & Prototype",
      subtitle: "Build the basics",
      short: "Foundation",
      zone: "Courtyard Gate",
      image: "assets/images/hero-nalanda.jpg",
      x: 140,
      y: 175,
      learn: [
        "Unity Editor and C# basics.",
        "2D sprites, Tilemaps and collisions.",
        "Player movement and camera."
      ],
      build: [
        "Create the Unity project and folder structure.",
        "Create the main character.",
        "Make a small courtyard.",
        "Add movement and collision.",
        "Add one NPC and one interaction."
      ],
      deliverable: "A playable character exploring a small university courtyard.",
      links: [
        { label: "Unity 6 Download", url: "https://unity.com/download" },
        { label: "C# Docs", url: "https://learn.microsoft.com/en-us/dotnet/csharp/" }
      ]
    },
    {
      month: 2,
      title: "Core Game Systems",
      subtitle: "Investigation backbone",
      short: "Core Systems",
      zone: "Scriptorium Desk",
      image: "assets/images/level2-library.jpg",
      x: 470,
      y: 120,
      learn: [
        "UI, Canvas and buttons.",
        "C# classes, events and ScriptableObjects.",
        "Triggers and object interactions."
      ],
      build: [
        "Dialogue system.",
        "Inventory.",
        "Journal.",
        "Quest tracker.",
        "Object collection.",
        "Main menu and pause menu."
      ],
      deliverable: "A playable prototype with basic investigation systems.",
      links: [
        { label: "Unity Learn", url: "https://learn.unity.com/" },
        { label: "Kenney UI Packs", url: "https://kenney.nl/assets" }
      ]
    },
    {
      month: 3,
      title: "Levels 1, 2 and 3",
      subtitle: "First half of the story",
      short: "Levels 1–3",
      zone: "Hall of Numbers",
      image: "assets/images/level3-math-hall.svg",
      x: 840,
      y: 180,
      learn: [
        "Puzzle design and validation.",
        "Scene management.",
        "Animator and audio."
      ],
      build: [
        "Courtyard level.",
        "Library level.",
        "Mathematics Hall.",
        "First three story quests.",
        "First puzzle collection."
      ],
      deliverable: "First half of the story playable.",
      links: [
        { label: "Krita 2D Art", url: "https://krita.org/" },
        { label: "Freesound Audio", url: "https://freesound.org/" }
      ]
    },
    {
      month: 4,
      title: "Levels 4 and 5",
      subtitle: "Mysteries deepen",
      short: "Levels 4–5",
      zone: "Star Observatory",
      image: "assets/images/level4-astronomy.jpg",
      x: 960,
      y: 445,
      learn: [
        "Multi-stage puzzle logic.",
        "Clue combination.",
        "Save and load systems."
      ],
      build: [
        "Astronomy Hall.",
        "Secret Chamber.",
        "Star-pattern puzzle.",
        "Hidden entrance.",
        "Manuscript investigation."
      ],
      deliverable: "Five levels and all main investigation systems working.",
      links: [
        { label: "Unity Manual", url: "https://docs.unity3d.com/Manual/index.html" },
        { label: "OpenGameArt", url: "https://opengameart.org/" }
      ]
    },
    {
      month: 5,
      title: "Final Level & Polish",
      subtitle: "Complete narrative arc",
      short: "Level 6 & Polish",
      zone: "Archive Sanctum",
      image: "assets/images/level6-investigation.jpg",
      x: 590,
      y: 505,
      learn: [
        "Branching dialogue.",
        "Game optimization.",
        "Testing and debugging."
      ],
      build: [
        "Final Investigation.",
        "Forgery detection.",
        "Ending sequence.",
        "Settings and sound controls.",
        "Visual and audio improvements."
      ],
      deliverable: "Complete playable game from beginning to end.",
      links: [
        { label: "Mixkit SFX", url: "https://mixkit.co/free-sound-effects/" },
        { label: "Itch.io 2D Assets", url: "https://itch.io/game-assets/tag-2d" }
      ]
    },
    {
      month: 6,
      title: "Testing & Release",
      subtitle: "Ship to PC & Android",
      short: "Release",
      zone: "Beacon of Release",
      image: "assets/images/level5-secret-chamber.jpg",
      x: 200,
      y: 455,
      learn: [
        "Build settings.",
        "Device testing.",
        "Bug tracking and release preparation."
      ],
      build: [
        "Test all six levels.",
        "Fix gameplay and UI bugs.",
        "Test PC and Android controls.",
        "Optimize performance.",
        "Create final builds and project documentation."
      ],
      deliverable: "Final Android APK and PC build.",
      links: [
        { label: "GitHub Releases", url: "https://github.com/" },
        { label: "Unity Docs", url: "https://docs.unity3d.com/Manual/index.html" }
      ]
    }
  ],

  assets: [
    { category: "Player", items: "Idle, walking in four directions", tag: "Characters" },
    { category: "NPCs", items: "Scholars, librarian, university staff", tag: "Characters" },
    { category: "Environment", items: "Courtyard, library, classroom, observatory", tag: "World" },
    { category: "Objects", items: "Books, tables, doors, scrolls, manuscripts", tag: "Props" },
    { category: "Puzzle assets", items: "Numbers, symbols, star patterns, inscriptions", tag: "Puzzles" },
    { category: "UI", items: "Inventory icons, journal, buttons, quest panel", tag: "Interface" },
    { category: "Audio", items: "Background music, footsteps, interaction sounds", tag: "Sound" },
    { category: "Effects", items: "Door opening, collected items, puzzle success", tag: "VFX" }
  ],

  folderTree: {
    name: "LostManuscriptOfNalanda/",
    desc: "Root Unity 6 project directory.",
    children: [
      {
        name: "Assets/",
        desc: "All game artwork, code, scenes, prefabs, and configuration files.",
        children: [
          {
            name: "Art/",
            desc: "Hand-painted 2D visual assets (keep one consistent painted style!).",
            children: [
              { name: "Characters/", desc: "Main character & NPC sprites, turnarounds, portraits." },
              { name: "Environments/", desc: "Tilemaps, terracotta walls, floors, arches, prop backgrounds." },
              { name: "Objects/", desc: "Scrolls, desks, lamps, manuscripts, doors, puzzle stones." },
              { name: "UI/", desc: "Parchment panels, inventory icons, buttons, dialogue boxes." }
            ]
          },
          {
            name: "Audio/",
            desc: "Atmospheric soundtrack and crisp foley effects.",
            children: [
              { name: "Music/", desc: "Courtyard, library, astronomy & mystery ambient loops." },
              { name: "SFX/", desc: "Footsteps, page flips, door unlocks, puzzle chime, button clicks." }
            ]
          },
          { name: "Animations/", desc: "Animator Controllers & 4-directional walk/idle clips." },
          { name: "Materials/", desc: "2D lighting, custom shaders, physics materials." },
          { name: "Prefabs/", desc: "Reusable NPCs, collectible clues, doors, UI widgets." },
          { name: "Scenes/", desc: "Separate Unity scenes for Courtyard through Final Investigation + Menus." },
          {
            name: "Scripts/",
            desc: "Modular C# scripts cleanly grouped by system.",
            children: [
              { name: "Player/", desc: "[Person 1] 4-direction movement, Input System wrapper, interaction ray/trigger." },
              { name: "Dialogue/", desc: "[Person 2] Conversation runner, typewriter effect, branching choices." },
              { name: "Inventory/", desc: "[Person 2] Clue storage, item definitions, collection popups." },
              { name: "Quests/", desc: "[Person 2] Objective tracker, step completion events, journal sync." },
              { name: "Puzzles/", desc: "[Person 1] Math pattern checks, star sequencing, forgery comparison logic." },
              { name: "UI/", desc: "[Person 2] Main menu, pause menu, settings, mobile virtual controls." },
              { name: "SaveSystem/", desc: "[Person 1] JSON progress save/load & PlayerPrefs audio settings." }
            ]
          },
          { name: "ScriptableObjects/", desc: "Data assets for dialogues, quests, items, and puzzle configs." },
          { name: "Settings/", desc: "URP/2D renderer settings & Input Actions asset." }
        ]
      },
      { name: "Documentation/", desc: "GDD notes, puzzle diagrams, story script, and QA logs." }
    ]
  },

  teamTwo: [
    {
      id: "p1",
      name: "Person 1",
      role: "Gameplay, Puzzles & Core C#",
      badge: "Core Scripting",
      folders: ["Assets/Scripts/Player/", "Assets/Scripts/Puzzles/", "Assets/Scripts/SaveSystem/"],
      scripts: [
        { file: "PlayerMovement.cs", desc: "4-direction Rigidbody2D movement (keyboard + mobile joystick input)." },
        { file: "PlayerInteraction.cs", desc: "Detects nearby NPCs, clues, and doors using 2D trigger colliders." },
        { file: "PuzzleController.cs", desc: "Validates math patterns, star sequences, and multi-stage logic." },
        { file: "ForgeryCompare.cs", desc: "Checks player selections on side-by-side manuscript pages." },
        { file: "SceneDoorTrigger.cs", desc: "Unlocks new areas and loads the next Unity scene." },
        { file: "SaveManager.cs", desc: "Saves/loads progress as JSON and settings via PlayerPrefs." }
      ],
      extraDuties: [
        "Tilemap setup, wall colliders & camera follow",
        "Git repository setup, branch merges & conflict prevention",
        "Android APK & Windows PC build settings and optimization"
      ],
      starterTitle: "PlayerMovement.cs (Unity 6 Starter)",
      starterCode: `using UnityEngine;
using UnityEngine.InputSystem;

[RequireComponent(typeof(Rigidbody2D))]
public class PlayerMovement : MonoBehaviour
{
    [SerializeField] private float moveSpeed = 4.5f;
    private Rigidbody2D rb;
    private Vector2 moveInput;

    private void Awake() => rb = GetComponent<Rigidbody2D>();

    // Hook this up to Unity Input System "Move" action
    public void OnMove(InputValue value)
    {
        moveInput = value.Get<Vector2>();
    }

    private void FixedUpdate()
    {
        rb.MovePosition(rb.position + moveInput.normalized * (moveSpeed * Time.fixedDeltaTime));
    }
}`
    },
    {
      id: "p2",
      name: "Person 2",
      role: "UI, Story, Inventory & Quests C#",
      badge: "Systems Scripting",
      folders: ["Assets/Scripts/Dialogue/", "Assets/Scripts/Inventory/", "Assets/Scripts/Quests/", "Assets/Scripts/UI/"],
      scripts: [
        { file: "DialogueData.cs", desc: "ScriptableObject holding scholar name, portrait, lines & choices." },
        { file: "DialogueManager.cs", desc: "Runs conversations, typewriter text, and branching dialogue buttons." },
        { file: "InventoryManager.cs", desc: "Adds collected clues/fragments and updates inventory slots." },
        { file: "JournalUI.cs", desc: "Displays discovered story notes and manuscript evidence." },
        { file: "QuestManager.cs", desc: "Tracks active quest objectives using C# events." },
        { file: "MenuController.cs", desc: "Main menu, pause menu, settings sliders & mobile buttons." },
        { file: "AudioManager.cs", desc: "Plays background music loops and interaction sound effects." }
      ],
      extraDuties: [
        "Writing scholar dialogues, clues & journal entries",
        "Organizing Canvas layouts, icons & hand-painted UI assets",
        "Playtesting story pacing & logging bugs for each level"
      ],
      starterTitle: "QuestManager.cs (Unity 6 Starter)",
      starterCode: `using System;
using UnityEngine;

public class QuestManager : MonoBehaviour
{
    public static QuestManager Instance { get; private set; }
    public event Action<string> OnQuestUpdated;

    public string CurrentObjective { get; private set; } = "Talk to the Courtyard Scholar";

    private void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
        DontDestroyOnLoad(gameObject);
    }

    public void SetObjective(string nextObjective)
    {
        CurrentObjective = nextObjective;
        OnQuestUpdated?.Invoke(CurrentObjective);
    }
}`
    }
  ],

  checklist: [
    "Install Unity Hub and Unity 6 with the 2D development modules",
    "Install and configure Visual Studio or VS Code for Unity C#",
    "Create the Lost Manuscript of Nalanda project",
    "Create the folder structure",
    "Create a GitHub repository",
    "Prepare the main character's temporary sprite",
    "Create a small courtyard Tilemap",
    "Implement four-direction player movement",
    "Add camera following and collision",
    "Create one NPC with an interaction prompt",
    "Prepare the first dialogue and first quest"
  ],

  sprint14: [
    { day: 1, work: "Install Unity and create project", phase: "Setup", owner: "Both" },
    { day: 2, work: "Learn Unity interface and scene basics", phase: "Setup", owner: "Both" },
    { day: 3, work: "Learn C# movement logic", phase: "Movement", owner: "Person 1" },
    { day: 4, work: "Create player movement", phase: "Movement", owner: "Person 1" },
    { day: 5, work: "Add walking animations", phase: "Movement", owner: "Person 1" },
    { day: 6, work: "Add camera follow", phase: "Movement", owner: "Person 1" },
    { day: 7, work: "Create courtyard Tilemap", phase: "World", owner: "Person 1" },
    { day: 8, work: "Add walls and collision", phase: "World", owner: "Person 1" },
    { day: 9, work: "Create first NPC", phase: "Interaction", owner: "Person 2" },
    { day: 10, work: "Add interaction detection", phase: "Interaction", owner: "Person 1" },
    { day: 11, work: "Build dialogue UI", phase: "Interaction", owner: "Person 2" },
    { day: 12, work: "Add first collectible clue", phase: "Quest", owner: "Person 2" },
    { day: 13, work: "Create a simple quest", phase: "Quest", owner: "Person 2" },
    { day: 14, work: "Test and fix the complete prototype", phase: "Polish", owner: "Both" }
  ],

  scope: [
    { area: "Story", target: "6 levels", included: true },
    { area: "Gameplay", target: "Exploration and investigation", included: true },
    { area: "Puzzle types", target: "5–8 unique puzzle types", included: true },
    { area: "NPCs", target: "5–8 important characters", included: true },
    { area: "Main systems", target: "Dialogue, inventory, quests, journal, save", included: true },
    { area: "Platforms", target: "Android and Windows PC", included: true },
    { area: "Graphics", target: "Hand-painted 2D", included: true },
    { area: "Multiplayer", target: "Not included", included: false },
    { area: "Online server", target: "Not required", included: false },
    { area: "Combat", target: "Not included in the first version", included: false }
  ]
};
