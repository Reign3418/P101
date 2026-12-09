/**
 * notebookCurriculumMatcher.js
 * Bridges Jupyter Notebook cells with the P101 localized curriculum,
 * connecting notebook lecture sections (such as Prof. Jade Cao's Module 6.1)
 * directly to Tony Gaddis's "Starting Out with Python" (6th Ed.) textbook references,
 * "The Why" pedagogical breakdowns, RAM mental models, and real-world analogies.
 */

// Explicit mapping rules for known lecture notebooks
const LECTURE_NOTEBOOK_RULES = [
  // Module 14.1: Introduction to Algorithms (Prof. Jade Cao)
  {
    matcher: (name, id) => /(14\.1|algorithm)/i.test(name || '') || id === 'prof-cao-module-14-1',
    chapterNum: 17,
    sectionRules: [
      // 17.2: Big-O Efficiency & Recursion vs Iteration
      {
        sectionNum: '17.2',
        sectionId: '17-2',
        triggers: [
          /Algorithm\s*Efficiency/i,
          /Big-?O/i,
          /O\(1\)|O\(log\s*n\)|O\(n\)|O\(n²\)|O\(n\^2\)/i,
          /Recursion\s*vs\.?\s*Iteration/i,
          /4\.1\s*Iteration/i,
          /4\.2\s*Recursion/i,
          /4\.3\s*Factorial/i,
          /4\.4\s*Connection\s*Back/i,
          /factorial_iterative|factorial_recursive/i,
          /countdown\(/i,
          /mystery\(/i,
          /base\s*case/i,
          /recursive\s*step/i,
          /Practice\s*4\s*—\s*Big-O/i,
          /Practice\s*5\s*—\s*Recursion/i
        ]
      },
      // 17.1: Searching & Sorting (Linear, Binary, Bubble, Selection)
      {
        sectionNum: '17.1',
        sectionId: '17-1',
        triggers: [
          /Introduction\s*to\s*Algorithms/i,
          /What\s*Is\s*an\s*Algorithm/i,
          /Searching/i,
          /Linear\s*Search/i,
          /Binary\s*Search/i,
          /Sorting/i,
          /Bubble\s*Sort/i,
          /Selection\s*Sort/i,
          /smallest_index/i,
          /middle\s*=\s*\(low\s*\+\s*high\)\s*\/\/\s*2/i,
          /Wrap-Up|Exit\s*Ticket|Coddy\s*Visualize|Python\s*Tutor/i
        ]
      }
    ]
  },
  // Module 11.2: NC Population Investigation — Analytics & Viz (Prof. Jade Cao)
  {
    matcher: (name, id) => /(11\.2|nc[_\s-]*population|osbm)/i.test(name || '') || id === 'prof-cao-module-11-2',
    chapterNum: 14,
    sectionRules: [
      {
        sectionNum: '14.2',
        sectionId: '14-2',
        triggers: [
          /Module\s*11\.2/i,
          /NC\s*Population/i,
          /Can\s*Migration\s*Rescue/i,
          /Nested\s*Loop/i,
          /How\s*Do\s*Analysts\s*Get\s*Data/i,
          /NC_OSBM_Population/i,
          /Unit\s*of\s*analysis/i,
          /Where\s*Is\s*North\s*Carolina\s*Growing/i,
          /Why\s*Does\s*Population\s*Change/i,
          /Comparable\s*Rates/i,
          /Quadrant\s*Analysis/i,
          /Starting\s*Size/i,
          /Migration\s*Related\s*to\s*Growth/i,
          /Simple\s*Regression|np\.polyfit/i,
          /residual/i,
          /Find\s*the\s*Exceptions/i,
          /Local\s*Spotlight|Harnett|Chatham/i,
          /Estimate\s*vs\s*Projection|projected_growth/i,
          /natural_change|net_migration|migration_rate/i,
          /Final\s*Takeaways|Assignment/i
        ]
      }
    ]
  },
  // Module 11.1: Analyst Thinking — Seven Lenses (Prof. Jade Cao)
  {
    matcher: (name, id) => /(11\.1|analytics_viz|analyst.*think)/i.test(name || '') || id === 'prof-cao-module-11-1',
    chapterNum: 14,
    sectionRules: [
      {
        sectionNum: '14.1',
        sectionId: '14-1',
        triggers: [
          /Module\s*11/i,
          /Seven\s*Ways\s*Analysts\s*Think/i,
          /modern\s*analyst\s*workflow/i,
          /Consumer\s*Insights|candy|winpercent/i,
          /Product\s*Analytics|lego_sets|lego_themes|\.merge\(/i,
          /Election\s*Data|Counts,\s*Rates|early_in_person/i,
          /How\s*Strong\s*Is\s*the\s*Evidence|reddit|posts_analyzed/i,
          /Trend\s*vs\.?\s*Noise|unrate|rolling_3m/i,
          /Sports\s*Analytics|Volume\s*vs\.?\s*Efficiency|points_per_fga|nba/i,
          /Cybersecurity|Rare\s*Events|cic_counts|confusion/i,
          /The\s*Seven\s*Lenses/i,
          /AI-Era\s*Analytics|AI\s*prompt\s*pattern/i,
          /Analyst\s*Mini-Project|Deliverables|Explorer|Closing/i,
          /groupby\(|plt\.figure|plt\.subplots/i
        ]
      }
    ]
  },
  // Module 10.2: Automotive Validation — Messy CAN Bus Signals (Prof. Jade Cao)
  {
    matcher: (name, id) => /(10\.2|validation_in_cars|can[_\s-]*validation)/i.test(name || '') || id === 'prof-cao-module-10-2',
    chapterNum: 13,
    sectionRules: [
      {
        sectionNum: '13.2',
        sectionId: '13-2',
        triggers: [
          /Module\s*10/i,
          /When\s*the\s*Real\s*World\s*Gets\s*Messy/i,
          /network\s*of\s*small\s*computers|ECU|CAN\s*=/i,
          /DBC|vehicle_demo\.dbc|cantools/i,
          /Decode\s*a\s*CAN\s*frame|decode_message/i,
          /share\s*one\s*bus|arbitration/i,
          /virtual\s*CAN\s*bus|can\.Bus|can\.Message/i,
          /no\s*message\s*can\s*be\s*a\s*failure|timeout/i,
          /can\s*we\s*trust\s*it|wheel_speeds|find_suspicious_wheels|median/i,
          /frozen[- ]sensor|believable\s*number/i,
          /message\s*was\s*skipped|sequence_ok|max_count/i,
          /too\s*small|reconstruct/i,
          /requirements\s*can\s*be\s*wrong/i,
          /Fault\s*Injection|HIL|Hardware-in-the-Loop/i,
          /messy_drive_log\.csv|vehicle_status_bytes|wheel_speed_bytes/i,
          /Vehicle\s*Validation\s*Investigation|Validation\s*Summary/i,
          /test_validation_logic\.py|pytest/i,
          /Explorer\s*Path|Challenge|Career\s*connection|References/i
        ]
      }
    ]
  },
  // Module 10.1: Automotive Test Automation — Vehicle Rules & pytest (Prof. Jade Cao)
  {
    matcher: (name, id) => /(10\.1|test_auto_in_cars|vehicle_rules)/i.test(name || '') || id === 'prof-cao-module-10-1',
    chapterNum: 13,
    sectionRules: [
      {
        sectionNum: '13.1',
        sectionId: '13-1',
        triggers: [
          /Test\s*Automation\s*—\s*Automotive/i,
          /Vehicle\s*Validation\s*Engineer/i,
          /Python\s*at\s*Work|General\s*Motors|Ford/i,
          /Career\s*Spotlight/i,
          /From\s*a\s*Requirement\s*to\s*Logic|speed_warning/i,
          /Boundary\s*Thinking/i,
          /Battery\s*Temperature|battery_safe/i,
          /Boolean\s*Logic|should_brake|Truth\s*Table/i,
          /Test\s*Cases\s*Before\s*Code|Sport\s*Mode|can_enter_sport_mode/i,
          /Automated\s*Tests|pytest\.mark\.parametrize/i,
          /Failure\s*Can\s*Be\s*Useful/i,
          /Tire\s*Pressure|tire_status/i,
          /Automotive\s*Validation\s*Studio|vehicle_rules\.py|test_vehicle_rules\.py/i,
          /Vehicle\s*Safety\s*Validation|Guided\s*Path|Explorer\s*Path|Open\s*Challenge|Exit\s*Check|Resources/i
        ]
      }
    ]
  },
  // Module 9.2: How Programs Are Designed (Prof. Jade Cao)
  {
    matcher: (name, id) => /(9\.2|review2|how_programs_are_designed)/i.test(name || '') || id === 'prof-cao-module-9-2',
    chapterNum: 12,
    sectionRules: [
      {
        sectionNum: '12.2',
        sectionId: '12-2',
        triggers: [
          /Module\s*9\.2/i,
          /How\s*Programs\s*Are\s*Designed/i,
          /Start\s*with\s*the\s*Problem/i,
          /Algorithm:\s*The\s*Solution\s*Before\s*the\s*Syntax|find_largest|find_lowest/i,
          /Decomposition/i,
          /Abstraction/i,
          /Function\s*or\s*Class/i,
          /Inheritance:\s*Why\s*Does\s*It\s*Exist|super\(\)/i,
          /IS-A\s*vs\.?\s*HAS-A/i,
          /Mini\s*Course\s*Management\s*System|enroll\(|show_roster|roster_names/i,
          /Separation\s*of\s*Concerns|save_roster/i,
          /Requirement\s*→\s*Test|test_new_course/i,
          /Correctness,\s*Design,\s*and\s*Style/i,
          /Project\s*Thinking|Exit\s*Ticket|What\s*to\s*Remember|Homework\s*—\s*Module\s*9\.2/i,
          /Contact\s*Manager|Employee\s*hierarchy|ShoppingCart/i
        ]
      }
    ]
  },
  // Module 9.1: How Python Really Works (Prof. Jade Cao)
  {
    matcher: (name, id) => /(9\.1|review1|how_python_really_works)/i.test(name || '') || id === 'prof-cao-module-9-1',
    chapterNum: 12,
    sectionRules: [
      {
        sectionNum: '12.1',
        sectionId: '12-1',
        triggers: [
          /Module\s*9\.1/i,
          /How\s*Python\s*Really\s*Works/i,
          /Reconnect\s*the\s*Pieces|get_passing_students/i,
          /Variable\s*Is\s*a\s*Box|Objects\s*Are\s*Everywhere/i,
          /Immutable\s*Objects|Reassignment\s*Is\s*Not\s*Mutation|Strings\s*Are\s*Immutable/i,
          /Mutable\s*Objects/i,
          /Two\s*Names\s*Can\s*Refer|Independent\s*Copy|Alias/i,
          /Equality\s*vs\.?\s*Identity|`?is\s*None`?/i,
          /Pass\s*Data\s*to\s*a\s*Function|mutate_list|reassign_list/i,
          /Scope:\s*Which\s*Name/i,
          /Revisit\s*Classes|What\s*Does\s*`?self`?\s*Mean|Independent\s*State/i,
          /Control\s*Flow:\s*Who\s*Decides/i,
          /Trace\s*Before\s*You\s*Run|record_pass/i,
          /StudyTracker|TemperatureTracker|Exit\s*Ticket|What\s*to\s*Remember|Homework\s*—\s*Module\s*9\.1/i
        ]
      }
    ]
  },
  // Module 8.1: Testing Your Code (Prof. Jade Cao)
  {
    matcher: (name, id) => /(8\.1|testing|test_your_code|pytest)/i.test(name || '') || id === 'prof-cao-module-8-1',
    chapterNum: 11,
    sectionRules: [
      // 11.1: Testing Mindset, Expected vs Actual, Boundary Cases, assert
      {
        sectionNum: '11.1',
        sectionId: '11-1',
        triggers: [
          /Module\s*8\s*—\s*Testing/i,
          /Part\s*1\s*—\s*Live\s*Coding/i,
          /How\s*a\s*Program\s*Actually\s*Gets\s*Built/i,
          /Maintenance\s*Report\s*Processor\s*—\s*Problem\s*Reminder/i,
          /Debugging\s*Prediction/i,
          /Notebook\s*State/i,
          /Part\s*2\s*—\s*Why\s*Test/i,
          /Expected\s*result/i,
          /Actual\s*result/i,
          /Normal\s*Cases\s*and\s*Edge\s*Cases/i,
          /Part\s*3\s*—\s*Your\s*First\s*Automated\s*Check:\s*`?assert`?/i,
          /assert\s+/i,
          /is_passing/i,
          /format_username/i,
          /Make\s*a\s*Test\s*Fail\s*on\s*Purpose/i
        ]
      },
      // 11.2: pytest, Testing Classes, Fixtures, Refactoring Guardrails
      {
        sectionNum: '11.2',
        sectionId: '11-2',
        triggers: [
          /Part\s*4\s*—\s*From\s*`?assert`?\s*to\s*`?pytest`?/i,
          /pip\s*install.*pytest/i,
          /pytest/i,
          /test_discount\.py/i,
          /discount\.py/i,
          /calculate_discount/i,
          /Reading\s*a\s*Failed\s*Test/i,
          /Instructor\s*Demo/i,
          /Part\s*5\s*—\s*Testing\s*Is\s*About\s*Behavior/i,
          /Refactoring\s*=\s*change\s*structure/i,
          /Part\s*6\s*—\s*Testing\s*a\s*Class/i,
          /GameCharacter/i,
          /take_damage/i,
          /Exposure:\s*Fixtures/i,
          /fixture/i,
          /Part\s*7\s*—\s*In-Class\s*Practice:\s*Test\s*the\s*Parking\s*Fee/i,
          /parking_fee/i,
          /Exit\s*Ticket/i,
          /Homework\s*—\s*5\s*Exercises/i,
          /Shipping\s*Cost\s*Tests/i,
          /Username\s*Cleaner/i,
          /Movie\s*Ticket\s*Boundary/i,
          /Class\s*Test\s*—\s*Battery/i,
          /Refactor\s*Without\s*Breaking\s*Behavior/i,
          /Code\s*is\s*a\s*claim\.\s*A\s*test\s*is\s*evidence/i
        ]
      }
    ]
  },
  // Module 7.2: Robust Programs, Saved Data & Refactoring (Prof. Jade Cao)
  {
    matcher: (name, id) => /(7\.2|robust.*programs?|saved.*data|refactoring)/i.test(name || '') || id === 'prof-cao-module-7-2',
    chapterNum: 10,
    sectionRules: [
      // 8.1: Processing Multiple Files, Reading, Word Counting, Maintenance Logs
      {
        sectionNum: '10.1',
        sectionId: '10-1',
        triggers: [
          /Part\s*B\s*—\s*From\s*One\s*File\s*to\s*Many/i,
          /Analyze\s*Text/i,
          /Count\s*a\s*Word\s*or\s*Phrase/i,
          /Repeated\s*Code\s*Is\s*Sending\s*Us\s*a\s*Message/i,
          /summarize_file/i,
          /shop_notes/i,
          /In-Class\s*Practice\s*—\s*Maintenance\s*Report\s*Processor/i,
          /maintenance_[abc]\.txt/i,
          /Maintenance\s*Report/i
        ]
      },
      // 8.2: Exception Handling (else block, FileNotFoundError, pass), JSON Persistence, Refactoring
      {
        sectionNum: '10.2',
        sectionId: '10-2',
        triggers: [
          /Part\s*A\s*—\s*Better\s*Exception\s*Handling/i,
          /The\s*`?else`?\s*Block/i,
          /A\s*File\s*Can\s*Be\s*Missing/i,
          /Handling\s*`?FileNotFoundError`?/i,
          /Fix\s*the\s*Bug\s*or\s*Handle\s*the\s*Exception/i,
          /Part\s*C\s*—\s*Silent\s*Failure/i,
          /`?pass`?\s*—\s*Intentionally\s*Do\s*Nothing/i,
          /Report\s*It\s*or\s*Stay\s*Quiet/i,
          /External\s*Boundaries/i,
          /Part\s*D\s*—\s*Saving\s*Structured\s*Data\s*with\s*JSON/i,
          /Save\s*Data\s*with\s*`?json\.dump\(\)`?/i,
          /Load\s*It\s*Back\s*with\s*`?json\.load\(\)`?/i,
          /json\.dump/i,
          /json\.load/i,
          /player_profile\.json/i,
          /Remember\s*the\s*User/i,
          /Part\s*E\s*—\s*Refactoring/i,
          /What\s*Is\s*Refactoring/i,
          /First\s*Refactor/i,
          /Separate\s*the\s*Jobs/i,
          /Refactoring\s*Is\s*NOT/i,
          /Verify\s*the\s*User/i,
          /Bridge\s*to\s*Testing/i,
          /Exit\s*Ticket/i,
          /Homework\s*—\s*Game\s*Profile\s*Manager/i
        ]
      }
    ]
  },
  // Module 7.1: Files & Basic Exceptions (Prof. Jade Cao)
  {
    matcher: (name, id) => ((/(7\.1|files?.*exceptions?|exceptions?.*files?)/i.test(name || '') && !/7\.2/i.test(name || '')) || id === 'prof-cao-module-7-1'),
    chapterNum: 10,
    sectionRules: [
      // 8.1: File I/O, 'with' Statement, read/write/append, newlines, storage vs memory
      {
        sectionNum: '10.1',
        sectionId: '10-1',
        triggers: [
          /Part\s*A\s*—\s*Working\s*with\s*Files/i,
          /Where\s*Is\s*the\s*File/i,
          /Reading\s*an\s*Entire\s*File/i,
          /Why\s*Do\s*We\s*Use\s*`?with`?/i,
          /Storage\s*vs\.?\s*Memory/i,
          /Extra\s*Blank\s*Lines/i,
          /rstrip/i,
          /Three\s*Common\s*Ways\s*to\s*Read/i,
          /Old\s*Skills\s*\+\s*File\s*Data/i,
          /Mini\s*Practice\s*—\s*Analyze\s*the\s*Log/i,
          /Working\s*with\s*File\s*Contents/i,
          /Larger\s*Files/i,
          /Tiny\s*Data\s*Investigation/i,
          /One\s*Important\s*Trap:\s*Text\s*Is\s*Text/i,
          /Part\s*B\s*—\s*Writing\s*Files/i,
          /Writing\s*Multiple\s*Lines/i,
          /Append\s*Instead\s*of\s*Replace/i,
          /with\s+open/i,
          /mode\s*=\s*['"][rwa]['"]/i,
          /readlines/i,
          /learning_python\.txt/i,
          /today_notes\.txt/i,
          /vehicle_log\.txt/i,
          /pi_digits\.txt/i,
          /Vehicle\s*Service\s*Log\s*Analyzer/i,
          /Activity\s*Tracker/i,
          /Exit\s*Ticket/i,
          /Homework.*Activity\s*Tracker/i
        ]
      },
      // 8.2: Exception Handling: try, except, FileNotFoundError, ValueError, while loop recovery
      {
        sectionNum: '10.2',
        sectionId: '10-2',
        triggers: [
          /Part\s*C\s*—\s*Real\s*Programs\s*Go\s*Wrong/i,
          /Crashing\s*Is\s*Unfriendly/i,
          /Our\s*First\s*`?try\/except`?/i,
          /try\s*:\s*.*except/i,
          /FileNotFoundError/i,
          /ValueError/i,
          /Another\s*Common\s*Problem/i,
          /Exception\s*\+\s*`?while`?\s*=\s*Try\s*Again/i,
          /defensive\s*programming/i,
          /traceback/i,
          /missing_file\.txt/i,
          /int\(["']pizza["']\)/i,
          /input\s*validation/i
        ]
      }
    ]
  },
  // Module 6.2: Classes, Part 2: Connecting Classes (Inheritance & Composition) (Prof. Jade Cao)
  {
    matcher: (name, id) => /(6\.2|class2|classes[_\s-]*2|inheritance|composition)/i.test(name || '') || id === 'prof-cao-module-6-2',
    chapterNum: 9,
    sectionRules: [
      // 10.1: Inheritance, Subclasses, super(), Method Overriding ("IS-A")
      {
        sectionNum: '9.1',
        sectionId: '9-1',
        triggers: [
          /1\.\s*Warm-Up/i,
          /2\.\s*Why\s*Inheritance/i,
          /3\.\s*Inheritance\s*=\s*[“"]IS\s*A[”"]/i,
          /4\.\s*Your\s*First\s*Child\s*Class/i,
          /5\.\s*Inheritance\s*Is\s*More\s*Than\s*Saving\s*Typing/i,
          /6\.\s*The\s*Child\s*Needs\s*Extra\s*Data/i,
          /7\.\s*Understanding\s*`?super\(\)`?/i,
          /8\.\s*The\s*Child\s*Can\s*Add\s*New\s*Behavior/i,
          /9\.\s*Method\s*Overriding/i,
          /super\(\)\.__init__/i,
          /ElectricVehicle\(Vehicle\)/i,
          /EmailNotification\(Notification\)/i,
          /\bIS[- ]A\b/i,
          /overrid/i,
          /subclass/i,
          /parent\s*class/i
        ]
      },
      // 10.2: Composition, Aggregation & Objects Working Together ("HAS-A")
      {
        sectionNum: '9.2',
        sectionId: '9-2',
        triggers: [
          /10\.\s*Inheritance\s*Is\s*NOT\s*Every\s*Relationship/i,
          /11\.\s*Composition\s*=\s*[“"]HAS\s*A[”"]/i,
          /12\.\s*Inheritance\s*vs\.?\s*Composition/i,
          /13\.\s*Objects\s*Working\s*Together/i,
          /14\.\s*Design\s*Check/i,
          /15\.\s*Do\s*Classes\s*Need\s*Separate\s*Files/i,
          /16\.\s*Optional\s*Colab\s*Demo/i,
          /17\.\s*Knowledge\s*Check/i,
          /In-Class\s*Practice\s*—\s*Campus\s*Library\s*System/i,
          /Campus\s*Library/i,
          /\bHAS[- ]A\b/i,
          /LibraryItem/i,
          /self\.battery\s*=\s*Battery/i,
          /composition/i,
          /aggregation/i
        ]
      }
    ]
  },
  // Module 6.1: Classes, Part 1 (Prof. Jade Cao)
  {
    matcher: (name, id) => /(6\.1|class1|classes[_\s-]*1)/i.test(name || '') || (/(class|classes)/i.test(name || '') && !/6\.2|class2/i.test(name || '')) || id === 'prof-cao-module-6-1',
    chapterNum: 8,
    sectionRules: [
      // 9.1: Blueprint vs Instance, Allocation, __init__, self
      {
        sectionNum: '8.1',
        sectionId: '8-1',
        triggers: [
          /1\.\s*Functions\s*→\s*Classes/i,
          /2\.\s*We\s*Already\s*Know\s*One\s*Way\s*to\s*Model/i,
          /3\.\s*Class\s*vs\.?\s*Object/i,
          /4\.\s*Your\s*First\s*Class/i,
          /5\.\s*Four\s*Important\s*Words/i,
          /6\.\s*What\s*Happens\s*When\s*We\s*Create\s*an\s*Object/i,
          /7\.\s*The\s*Important\s*Line.*self\.name\s*=\s*name/i,
          /8\.\s*What\s*Is\s*`?self`?/i,
          /9\.\s*Attributes\s*Can\s*Start\s*from\s*Arguments/i,
          /Dog\(["']Milo["'],\s*3\)/i,
          /blueprint\s*vs\.?\s*instance/i,
          /mental\s*model.*Dog\s*object/i
        ]
      },
      // 9.2: Multiple Instances & Independent State
      {
        sectionNum: '8.2',
        sectionId: '8-2',
        triggers: [
          /10\.\s*Multiple\s*Instances\s*Have\s*Independent\s*State/i,
          /student1\s*=\s*Student/i,
          /independent\s*state/i,
          /multiple\s*objects.*independent/i,
          /Predict.*Student/i
        ]
      },
      // 9.3: Guarding Rules with Methods, Validation, Clamping
      {
        sectionNum: '8.3',
        sectionId: '8-3',
        triggers: [
          /11\.\s*Methods:\s*Functions\s*That\s*Belong/i,
          /12\.\s*Attribute\s*or\s*Method/i,
          /13\.\s*Three\s*Ways\s*to\s*Change\s*an\s*Attribute/i,
          /14\.\s*Methods\s*Can\s*Protect\s*Simple\s*Rules/i,
          /15\.\s*`?print\(\)`?\s*vs\.?\s*`?return`?/i,
          /17\.\s*Debugging\s*Classes/i,
          /guarding\s*business\s*rules/i,
          /read_pages/i,
          /current_page/i,
          /BankAccount/i
        ]
      },
      // 9.4: In-Class Lab: Pet Profile (State & Bounds)
      {
        sectionNum: '8.4',
        sectionId: '8-4',
        triggers: [
          /16\.\s*Design\s*a\s*Class\s*Before\s*Writing\s*It/i,
          /18\.\s*Knowledge\s*Check/i,
          /35[–-]40\s*minutes/i,
          /In-Class\s*Practice/i,
          /The\s*Pet\s*Profile/i,
          /Pet\(["']Luna["']/i,
          /is_tired/i,
          /energy\s*=\s*max\(0/i,
          /Smart\s*Lamp/i
        ]
      }
    ]
  },
  // Module 5.1 & 5.2: Functions & Modularity
  {
    matcher: (name) => /5\.1|5\.2|function/i.test(name || ''),
    chapterNum: 7,
    sectionRules: [
      { sectionNum: '7.1', sectionId: '7-1', triggers: [/def\s+\w+/, /parameters?\s*vs\s*arguments?/i, /void\s*function/i, /return\b/, /return\s*vs\s*print/i, /value-returning/i] },
      { sectionNum: '7.2', sectionId: '7-2', triggers: [/scope/i, /local\s*variable/i, /stack\s*frame/i, /\*args/, /\*\*kwargs/, /default\s*argument/i, /optional/i] }
    ]
  },
  // Module 4.1 & 4.2: While Loops & Workshops
  {
    matcher: (name) => /4\.1|4\.2|while/i.test(name || ''),
    chapterNum: 6,
    sectionRules: [
      { sectionNum: '6.1', sectionId: '6-1', triggers: [/while\s+/, /condition-controlled/i, /sentinel/i, /infinite\s*loop/i, /flag\b/i] },
      { sectionNum: '6.2', sectionId: '6-2', triggers: [/modulo/i, /%/, /nested/i, /workshop/i, /integrated/i] }
    ]
  },
  // Module 3.2: Dictionaries
  {
    matcher: (name) => /3\.2|dictionar/i.test(name || ''),
    chapterNum: 5,
    sectionRules: [
      { sectionNum: '5.1', sectionId: '5-1', triggers: [/\{.*:.*\}/, /key-value/i, /hash\s*table/i, /\.get\(/, /safe\s*lookup/i] },
      { sectionNum: '5.2', sectionId: '5-2', triggers: [/\.items\(\)/, /\.keys\(\)/, /\.values\(\)/, /nested\s*dict/i, /inventory/i] }
    ]
  },
  // Module 3.1: If Statements
  {
    matcher: (name) => /3\.1|if_statement/i.test(name || ''),
    chapterNum: 4,
    sectionRules: [
      { sectionNum: '4.1', sectionId: '4-1', triggers: [/\bif\s+/, /decision\s*structure/i, /and\b/, /or\b/, /not\b/, /boolean\s*logic/i, /membership/i, /\bin\s+/] },
      { sectionNum: '4.2', sectionId: '4-2', triggers: [/\belif\s+/, /\belse:/, /nested\s*if/i, /decision\s*chain/i] }
    ]
  },
  // Module 2.2: Working with Lists & For Loops
  {
    matcher: (name) => /2\.2|working_with_lists/i.test(name || ''),
    chapterNum: 3,
    sectionRules: [
      { sectionNum: '3.1', sectionId: '3-1', triggers: [/for\s+\w+\s+in\s+/, /iteration/i, /range\(/, /count-controlled/i, /accumulator/i, /total\s*\+=/] },
      { sectionNum: '3.2', sectionId: '3-2', triggers: [/slice/i, /\[\d*:\d*\]/, /tuple/i, /\.copy\(\)/, /copy/i] }
    ]
  },
  // Module 2.1: Intro to Lists
  {
    matcher: (name) => /2\.1|intro_to_lists/i.test(name || ''),
    chapterNum: 2,
    sectionRules: [
      { sectionNum: '2.1', sectionId: '2-1', triggers: [/\[.*\]/, /list\s*creation/i, /\[\s*-?\d+\s*\]/, /0-based\s*index/i, /negative\s*index/i, /\.append\(/, /\.insert\(/, /mutability/i] },
      { sectionNum: '2.2', sectionId: '2-2', triggers: [/\.pop\(/, /\.remove\(/, /del\s+/, /\.sort\(/, /\.reverse\(/, /reverse\s*=/i] }
    ]
  },
  // Module 1: Variables & Data Types
  {
    matcher: (name) => /01_|variables/i.test(name || ''),
    chapterNum: 1,
    sectionRules: [
      { sectionNum: '1.1', sectionId: '1-1', triggers: [/variable/i, /memory\s*slot/i, /name\s*error/i, /int\(/, /float\(/, /str\(/, /type\(/, /conversion/i] },
      { sectionNum: '1.2', sectionId: '1-2', triggers: [/f["'].*\{.*\}["']/, /f-string/i, /format/i, /strip\(/, /lower\(/, /upper\(/, /transformation/i, /immutable/i] }
    ]
  }
];

// Fallback topic detector for any custom or uploaded notebook (.ipynb)
const TOPIC_SIGNATURES = [
  {
    chapterNum: 17, // Module 14.1 (Algorithms: Search, Sort, Big-O, Recursion)
    defaultSectionNum: '17.1',
    weight: (text) => {
      let score = 0;
      if (/\b(binary\s*search|linear\s*search|bubble\s*sort|selection\s*sort)\b/i.test(text)) score += 7;
      if (/\b(big-?o|O\(log\s*n\)|O\(n\^?2\)|O\(n²\)|recursion|base\s*case)\b/i.test(text)) score += 6;
      if (/\b(factorial_recursive|binary_search)\b/i.test(text)) score += 6;
      return score;
    }
  },
  {
    chapterNum: 16, // Module 13.1 & 13.2 (Software Dev: Tkinter GUI & CRUD)
    defaultSectionNum: '16.1',
    weight: (text) => {
      let score = 0;
      if (/\b(tkinter|ttk\.Combobox|mainloop\(\)|curselection\(\))\b/i.test(text)) score += 7;
      if (/\b(CRUD|callback|Listbox|messagebox)\b/i.test(text)) score += 5;
      return score;
    }
  },
  {
    chapterNum: 15, // Module 12.1 & 12.2 (Game Dev: Pygame, Game Loop, Collision, Gravity)
    defaultSectionNum: '15.1',
    weight: (text) => {
      let score = 0;
      if (/\b(pygame|colliderect|clock\.tick|display\.flip)\b/i.test(text)) score += 7;
      if (/\b(game\s*loop|game\s*state|gravity|hitbox|frames\s*per\s*second)\b/i.test(text)) score += 5;
      return score;
    }
  },
  {
    chapterNum: 14, // Module 11.1 & 11.2 (Data Analytics, pandas, matplotlib, regression)
    defaultSectionNum: '14.1',
    weight: (text) => {
      let score = 0;
      if (/\b(pandas|pd\.read_csv|pd\.DataFrame|groupby\(|np\.polyfit)\b/i.test(text)) score += 7;
      if (/\b(matplotlib|plt\.figure|plt\.subplots|residual|quadrant\s*analysis)\b/i.test(text)) score += 5;
      return score;
    }
  },
  {
    chapterNum: 13, // Module 10.1 & 10.2 (Automotive Test Automation & CAN Validation)
    defaultSectionNum: '13.1',
    weight: (text) => {
      let score = 0;
      if (/\b(cantools|python-can|pytest\.mark\.parametrize|vehicle_rules|sequence_ok)\b/i.test(text)) score += 7;
      if (/\b(CAN\s*bus|ECU|DBC|fault\s*injection|Hardware-in-the-Loop|HIL|speed_warning|tire_status)\b/i.test(text)) score += 6;
      return score;
    }
  },
  {
    chapterNum: 12, // Module 9.1 & 9.2 (Mental Model: Mutability, Aliasing, Program Design)
    defaultSectionNum: '12.1',
    weight: (text) => {
      let score = 0;
      if (/\b(reassignment|mutability|aliasing|object\s*identity|is\s+None)\b/i.test(text)) score += 6;
      if (/\b(decomposition|abstraction|separation\s*of\s*concerns)\b/i.test(text)) score += 5;
      return score;
    }
  },
  {
    chapterNum: 11, // Module 8.1 (Testing, assert, pytest, refactoring)
    defaultSectionNum: '11.1',
    weight: (text) => {
      let score = 0;
      if (/\bassert\s+/i.test(text)) score += 6;
      if (/\bpytest\b/i.test(text)) score += 6;
      if (/def\s+test_\w+\s*\(/i.test(text)) score += 6;
      if (/\b(test\s*cases?|edge\s*cases?|expected\s*result|actual\s*result|fixture)\b/i.test(text)) score += 4;
      if (/\b(parking_fee|GameCharacter|is_passing)\b/i.test(text)) score += 4;
      return score;
    }
  },
  {
    chapterNum: 18, // Extended Ch 14 (SQLite)
    defaultSectionNum: '18.1',
    weight: (text) => {
      let score = 0;
      if (/sqlite3\.(connect|cursor)/i.test(text)) score += 7;
      if (/\b(SELECT|INSERT|UPDATE|DELETE|CREATE\s+TABLE)\b/i.test(text)) score += 5;
      return score;
    }
  },
  {
    chapterNum: 9, // Module 6.2 (Inheritance & Composition)
    defaultSectionNum: '9.1',
    weight: (text) => {
      let score = 0;
      if (/super\(\)\.__init__/i.test(text)) score += 7;
      if (/\bclass\s+\w+\(\w+\):/i.test(text)) score += 6;
      if (/\b(inheritance|subclass|superclass|polymorphism|override|composition)\b/i.test(text)) score += 4;
      if (/\b(is-a|has-a)\b/i.test(text)) score += 4;
      if (/Battery\s*\(|ElectricVehicle/i.test(text)) score += 3;
      return score;
    }
  },
  {
    chapterNum: 8, // Module 6.1 (Classes & OOP)
    defaultSectionNum: '8.1',
    weight: (text) => {
      let score = 0;
      if (/\bclass\s+\w+/i.test(text)) score += 6;
      if (/__init__/i.test(text)) score += 5;
      if (/\bself\.\w+/i.test(text)) score += 5;
      if (/\b(blueprint|instance|attributes?|methods?|object-oriented)\b/i.test(text)) score += 3;
      if (/create\s+an\s+object/i.test(text)) score += 5;
      return score;
    }
  },
  {
    chapterNum: 7, // Module 5.1 & 5.2 (Functions)
    defaultSectionNum: '7.1',
    weight: (text) => {
      let score = 0;
      if (/\bdef\s+\w+\s*\(/i.test(text)) score += 5;
      if (/\breturn\b/i.test(text)) score += 4;
      if (/\b(parameters?|arguments?|stack\s*frame|scope)\b/i.test(text)) score += 3;
      return score;
    }
  },
  {
    chapterNum: 10, // Module 7.1 & 7.2 (File I/O, Exceptions, JSON & Refactoring)
    defaultSectionNum: '10.1',
    weight: (text) => {
      let score = 0;
      if (/with\s+open\s*\(/i.test(text)) score += 6;
      if (/try\s*:/i.test(text) && /except/i.test(text)) score += 6;
      if (/json\.(dump|load)\s*\(/i.test(text)) score += 6;
      if (/\b(FileNotFoundError|ValueError|read\(\)|write\(\)|refactor|json)\b/i.test(text)) score += 4;
      return score;
    }
  },
  {
    chapterNum: 5, // Module 3.2 (Dictionaries)
    defaultSectionNum: '5.1',
    weight: (text) => {
      let score = 0;
      if (/\{[^}\n]+:[^}\n]+\}/.test(text)) score += 4;
      if (/\.(keys|values|items|get)\s*\(/i.test(text)) score += 4;
      if (/\b(dictionary|key-value|hash\s*table)\b/i.test(text)) score += 3;
      return score;
    }
  },
  {
    chapterNum: 6, // Module 4.1 & 4.2 (While Loops)
    defaultSectionNum: '6.1',
    weight: (text) => {
      let score = 0;
      if (/\bwhile\s+/i.test(text)) score += 5;
      if (/\b(sentinel|infinite\s*loop|flag)\b/i.test(text)) score += 4;
      return score;
    }
  },
  {
    chapterNum: 3, // Module 2.2 (For Loops)
    defaultSectionNum: '3.1',
    weight: (text) => {
      let score = 0;
      if (/\bfor\s+\w+\s+in\s+range\s*\(/i.test(text)) score += 5;
      if (/\bfor\s+\w+\s+in\s+/i.test(text)) score += 4;
      if (/\b(iteration|accumulator|tuple)\b/i.test(text)) score += 3;
      return score;
    }
  },
  {
    chapterNum: 2, // Module 2.1 (Lists)
    defaultSectionNum: '2.1',
    weight: (text) => {
      let score = 0;
      if (/\[\s*["'\w\d]/i.test(text)) score += 3;
      if (/\.(append|pop|remove|sort|reverse)\s*\(/i.test(text)) score += 4;
      if (/\b(list|indexing|mutability)\b/i.test(text)) score += 3;
      return score;
    }
  },
  {
    chapterNum: 4, // Module 3.1 (Conditionals)
    defaultSectionNum: '4.1',
    weight: (text) => {
      let score = 0;
      if (/\bif\s+.*:/i.test(text)) score += 4;
      if (/\belif\s+.*:/i.test(text) || /\belse\s*:/i.test(text)) score += 4;
      if (/\b(boolean|logical\s*operator)\b/i.test(text)) score += 3;
      return score;
    }
  },
  {
    chapterNum: 1, // Module 1 (Variables)
    defaultSectionNum: '1.1',
    weight: (text) => {
      let score = 0;
      if (/f["'].*\{.*\}["']/i.test(text)) score += 4;
      if (/\b(type\(|int\(|float\(|str\()\b/i.test(text)) score += 3;
      return score;
    }
  }
];

/**
 * Resolves whether a cell should display the "The Why & Gaddis Textbook Reference" companion.
 * 
 * @param {Object} params
 * @param {Object} params.cell - The notebook cell object { cell_type, source }
 * @param {number} params.cellIndex - Zero-indexed cell number
 * @param {Object} params.notebook - The active notebook
 * @param {Array} params.chapters - Array of localized chapters from chaptersData.js
 * @returns {Object|null} Match result with chapter, section, and pedagogical metadata, or null.
 */
export function resolveTextbookBridgeForCell({ cell, cellIndex, notebook, chapters }) {
  if (!cell || !chapters || chapters.length === 0) return null;

  const rawSource = Array.isArray(cell.source) ? cell.source.join('') : String(cell.source || '');
  const trimmed = rawSource.trim();
  if (!trimmed) return null;

  const notebookName = notebook?.name || '';
  const notebookId = notebook?.id || '';

  // 1. Check Explicit Lecture Notebook Rules
  const lectureRule = LECTURE_NOTEBOOK_RULES.find(rule => rule.matcher(notebookName, notebookId));

  if (lectureRule) {
    const targetChapter = chapters.find(c => c.num === lectureRule.chapterNum);
    if (targetChapter) {
      // Find matching section in this chapter
      for (const sRule of lectureRule.sectionRules) {
        const matchesTrigger = sRule.triggers.some(trigger => trigger.test(rawSource));
        if (matchesTrigger) {
          const targetSection = targetChapter.sections?.find(
            s => s.num === sRule.sectionNum || s.id === sRule.sectionId
          ) || targetChapter.sections?.[0];

          if (targetSection) {
            return buildMatchPayload(targetChapter, targetSection, 'exact_lecture');
          }
        }
      }
    }
  }

  // 2. For Markdown Cells with Headings (#, ##, ###) or Key Question Formats
  const isMarkdownHeading = cell.cell_type === 'markdown' && (
    trimmed.startsWith('#') ||
    trimmed.startsWith('##') ||
    trimmed.startsWith('###') ||
    /^\d+\.\s+[A-Z]/m.test(trimmed) ||
    /^(question|consider|mental model|what happens|how to)/i.test(trimmed)
  );

  // For code cells, only match if it contains prominent structural signatures (e.g. class Dog, def)
  const isEligibleCode = cell.cell_type === 'code' && (
    /\bclass\s+\w+/i.test(trimmed) ||
    /\bdef\s+\w+\s*\(/i.test(trimmed) ||
    /with\s+open\s*\(/i.test(trimmed)
  );

  if (!isMarkdownHeading && !isEligibleCode) {
    return null;
  }

  // 3. Fallback Topic Signature Matching
  let highestScore = 0;
  let bestCandidate = null;

  for (const sig of TOPIC_SIGNATURES) {
    const score = sig.weight(rawSource);
    if (score > highestScore && score >= 4) {
      highestScore = score;
      bestCandidate = sig;
    }
  }

  if (bestCandidate) {
    const targetChapter = chapters.find(c => c.num === bestCandidate.chapterNum);
    if (targetChapter) {
      const targetSection = targetChapter.sections?.find(
        s => s.num === bestCandidate.defaultSectionNum
      ) || targetChapter.sections?.[0];

      if (targetSection) {
        return buildMatchPayload(targetChapter, targetSection, 'topic_signature');
      }
    }
  }

  return null;
}

function buildMatchPayload(chapter, section, matchType) {
  return {
    matched: true,
    matchType,
    chapterNum: chapter.num,
    moduleCode: chapter.code_module,
    chapterTitle: chapter.title,
    sectionId: section.id,
    sectionNum: section.num,
    sectionTitle: section.title,
    why: section.why,
    concept: section.concept,
    pitfall: section.pitfall,
    bookRef: section.book_ref || null,
    breakdown: section.breakdown || null,
    deepDive: section.deep_dive || null
  };
}
