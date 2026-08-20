
const POEMS = [
  {
    "day": 1,
    "theme": "Learning to See",
    "title": "Introduction to Poetry",
    "author": "Billy Collins",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Introduction%20to%20Poetry%20Billy%20Collins",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 2,
    "theme": "Love & Desire",
    "title": "Sonnet 18",
    "author": "William Shakespeare",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Sonnet%2018%20William%20Shakespeare",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 3,
    "theme": "Nature & the Ordinary",
    "title": "Nothing Gold Can Stay",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Nothing%20Gold%20Can%20Stay%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 4,
    "theme": "Death, Grief & Memory",
    "title": "Do Not Go Gentle into That Good Night",
    "author": "Dylan Thomas",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Do%20Not%20Go%20Gentle%20into%20That%20Good%20Night%20Dylan%20Thomas",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 5,
    "theme": "Identity & the Self",
    "title": "Still I Rise",
    "author": "Maya Angelou",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Still%20I%20Rise%20Maya%20Angelou",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 6,
    "theme": "Society, Race & Power",
    "title": "Harlem",
    "author": "Langston Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Harlem%20Langston%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 7,
    "theme": "History & Myth",
    "title": "Ozymandias",
    "author": "Percy Bysshe Shelley",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Ozymandias%20Percy%20Bysshe%20Shelley",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 8,
    "theme": "The Strange & Surreal",
    "title": "The Red Wheelbarrow",
    "author": "William Carlos Williams",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Red%20Wheelbarrow%20William%20Carlos%20Williams",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 9,
    "theme": "Form & Experiment",
    "title": "The Fish",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Fish%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 10,
    "theme": "Spirituality, Faith & Doubt",
    "title": "God’s Grandeur",
    "author": "Gerard Manley Hopkins",
    "pfSearch": "https://www.poetryfoundation.org/search?query=God%E2%80%99s%20Grandeur%20Gerard%20Manley%20Hopkins",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 11,
    "theme": "Contemporary Voices",
    "title": "Catalog of Unabashed Gratitude",
    "author": "Ross Gay",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Catalog%20of%20Unabashed%20Gratitude%20Ross%20Gay",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 12,
    "theme": "The Greats",
    "title": "The Love Song of J. Alfred Prufrock",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Love%20Song%20of%20J.%20Alfred%20Prufrock%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 13,
    "theme": "Learning to See",
    "title": "The Peace of Wild Things",
    "author": "Wendell Berry",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Peace%20of%20Wild%20Things%20Wendell%20Berry",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 14,
    "theme": "Love & Desire",
    "title": "Wild Nights – Wild Nights!",
    "author": "Emily Dickinson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Wild%20Nights%20%E2%80%93%20Wild%20Nights%21%20Emily%20Dickinson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 15,
    "theme": "Nature & the Ordinary",
    "title": "The Road Not Taken",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Road%20Not%20Taken%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 16,
    "theme": "Death, Grief & Memory",
    "title": "When Death Comes",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=When%20Death%20Comes%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 17,
    "theme": "Identity & the Self",
    "title": "won’t you celebrate with me",
    "author": "Lucille Clifton",
    "pfSearch": "https://www.poetryfoundation.org/search?query=won%E2%80%99t%20you%20celebrate%20with%20me%20Lucille%20Clifton",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 18,
    "theme": "Society, Race & Power",
    "title": "Let America Be America Again",
    "author": "Langston Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Let%20America%20Be%20America%20Again%20Langston%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 19,
    "theme": "History & Myth",
    "title": "Ithaka",
    "author": "C. P. Cavafy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Ithaka%20C.%20P.%20Cavafy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 20,
    "theme": "The Strange & Surreal",
    "title": "The Jabberwocky",
    "author": "Lewis Carroll",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Jabberwocky%20Lewis%20Carroll",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 21,
    "theme": "Form & Experiment",
    "title": "The Waste Land",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Waste%20Land%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 22,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Desiderata",
    "author": "Max Ehrmann",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Desiderata%20Max%20Ehrmann",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 23,
    "theme": "Contemporary Voices",
    "title": "A Noiseless Patient Spider",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Noiseless%20Patient%20Spider%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 24,
    "theme": "The Greats",
    "title": "We Real Cool",
    "author": "Gwendolyn Brooks",
    "pfSearch": "https://www.poetryfoundation.org/search?query=We%20Real%20Cool%20Gwendolyn%20Brooks",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 25,
    "theme": "Learning to See",
    "title": "Because I could not stop for Death",
    "author": "Emily Dickinson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Because%20I%20could%20not%20stop%20for%20Death%20Emily%20Dickinson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 26,
    "theme": "Love & Desire",
    "title": "Mending Wall",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Mending%20Wall%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 27,
    "theme": "Nature & the Ordinary",
    "title": "The Second Coming",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Second%20Coming%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 28,
    "theme": "Death, Grief & Memory",
    "title": "The Raven",
    "author": "Edgar Allan Poe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Raven%20Edgar%20Allan%20Poe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 29,
    "theme": "Identity & the Self",
    "title": "The World Is Too Much with Us",
    "author": "William Wordsworth",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20World%20Is%20Too%20Much%20with%20Us%20William%20Wordsworth",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 30,
    "theme": "Society, Race & Power",
    "title": "Diving into the Wreck",
    "author": "Adrienne Rich",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Diving%20into%20the%20Wreck%20Adrienne%20Rich",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 31,
    "theme": "History & Myth",
    "title": "One Art",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=One%20Art%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 32,
    "theme": "The Strange & Surreal",
    "title": "The Summer Day",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Summer%20Day%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 33,
    "theme": "Form & Experiment",
    "title": "The Negro Speaks of Rivers",
    "author": "Langston Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Negro%20Speaks%20of%20Rivers%20Langston%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 34,
    "theme": "Spirituality, Faith & Doubt",
    "title": "The Tyger",
    "author": "William Blake",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Tyger%20William%20Blake",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 35,
    "theme": "Contemporary Voices",
    "title": "A Psalm of Life",
    "author": "Henry Wadsworth Longfellow",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Psalm%20of%20Life%20Henry%20Wadsworth%20Longfellow",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 36,
    "theme": "The Greats",
    "title": "Stopping by Woods on a Snowy Evening",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Stopping%20by%20Woods%20on%20a%20Snowy%20Evening%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 37,
    "theme": "Learning to See",
    "title": "Annabel Lee",
    "author": "Edgar Allan Poe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Annabel%20Lee%20Edgar%20Allan%20Poe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 38,
    "theme": "Love & Desire",
    "title": "The Red Poppy",
    "author": "Louise Glück",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Red%20Poppy%20Louise%20Gl%C3%BCck",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 39,
    "theme": "Nature & the Ordinary",
    "title": "Those Winter Sundays",
    "author": "Robert Hayden",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Those%20Winter%20Sundays%20Robert%20Hayden",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 40,
    "theme": "Death, Grief & Memory",
    "title": "A Dream Deferred",
    "author": "Langston Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Dream%20Deferred%20Langston%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 41,
    "theme": "Identity & the Self",
    "title": "The Lake Isle of Innisfree",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Lake%20Isle%20of%20Innisfree%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 42,
    "theme": "Society, Race & Power",
    "title": "The Orange",
    "author": "Wendy Cope",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Orange%20Wendy%20Cope",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 43,
    "theme": "History & Myth",
    "title": "Otherwise",
    "author": "Jane Kenyon",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Otherwise%20Jane%20Kenyon",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 44,
    "theme": "The Strange & Surreal",
    "title": "The Applicant",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Applicant%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 45,
    "theme": "Form & Experiment",
    "title": "Daddy",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Daddy%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 46,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Mirror",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Mirror%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 47,
    "theme": "Contemporary Voices",
    "title": "Lady Lazarus",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Lady%20Lazarus%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 48,
    "theme": "The Greats",
    "title": "The Man He Killed",
    "author": "Thomas Hardy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Man%20He%20Killed%20Thomas%20Hardy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 49,
    "theme": "Learning to See",
    "title": "Anthem for Doomed Youth",
    "author": "Wilfred Owen",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Anthem%20for%20Doomed%20Youth%20Wilfred%20Owen",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 50,
    "theme": "Love & Desire",
    "title": "In Flanders Fields",
    "author": "John McCrae",
    "pfSearch": "https://www.poetryfoundation.org/search?query=In%20Flanders%20Fields%20John%20McCrae",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 51,
    "theme": "Nature & the Ordinary",
    "title": "The Charge of the Light Brigade",
    "author": "Alfred, Lord Tennyson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Charge%20of%20the%20Light%20Brigade%20Alfred%2C%20Lord%20Tennyson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 52,
    "theme": "Death, Grief & Memory",
    "title": "Dover Beach",
    "author": "Matthew Arnold",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Dover%20Beach%20Matthew%20Arnold",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 53,
    "theme": "Identity & the Self",
    "title": "Crossing Brooklyn Ferry",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Crossing%20Brooklyn%20Ferry%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 54,
    "theme": "Society, Race & Power",
    "title": "I Hear America Singing",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=I%20Hear%20America%20Singing%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 55,
    "theme": "History & Myth",
    "title": "Song of Myself, 1",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Song%20of%20Myself%2C%201%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 56,
    "theme": "The Strange & Surreal",
    "title": "When I Heard the Learn’d Astronomer",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=When%20I%20Heard%20the%20Learn%E2%80%99d%20Astronomer%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 57,
    "theme": "Form & Experiment",
    "title": "I Wandered Lonely as a Cloud",
    "author": "William Wordsworth",
    "pfSearch": "https://www.poetryfoundation.org/search?query=I%20Wandered%20Lonely%20as%20a%20Cloud%20William%20Wordsworth",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 58,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Lines Composed a Few Miles above Tintern Abbey",
    "author": "William Wordsworth",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Lines%20Composed%20a%20Few%20Miles%20above%20Tintern%20Abbey%20William%20Wordsworth",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 59,
    "theme": "Contemporary Voices",
    "title": "Kubla Khan",
    "author": "Samuel Taylor Coleridge",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Kubla%20Khan%20Samuel%20Taylor%20Coleridge",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 60,
    "theme": "The Greats",
    "title": "To Autumn",
    "author": "John Keats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=To%20Autumn%20John%20Keats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 61,
    "theme": "Learning to See",
    "title": "Ode on a Grecian Urn",
    "author": "John Keats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Ode%20on%20a%20Grecian%20Urn%20John%20Keats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 62,
    "theme": "Love & Desire",
    "title": "Ode to a Nightingale",
    "author": "John Keats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Ode%20to%20a%20Nightingale%20John%20Keats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 63,
    "theme": "Nature & the Ordinary",
    "title": "She Walks in Beauty",
    "author": "Lord Byron",
    "pfSearch": "https://www.poetryfoundation.org/search?query=She%20Walks%20in%20Beauty%20Lord%20Byron",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 64,
    "theme": "Death, Grief & Memory",
    "title": "To His Coy Mistress",
    "author": "Andrew Marvell",
    "pfSearch": "https://www.poetryfoundation.org/search?query=To%20His%20Coy%20Mistress%20Andrew%20Marvell",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 65,
    "theme": "Identity & the Self",
    "title": "The Passionate Shepherd to His Love",
    "author": "Christopher Marlowe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Passionate%20Shepherd%20to%20His%20Love%20Christopher%20Marlowe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 66,
    "theme": "Society, Race & Power",
    "title": "A Valediction: Forbidding Mourning",
    "author": "John Donne",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Valediction%3A%20Forbidding%20Mourning%20John%20Donne",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 67,
    "theme": "History & Myth",
    "title": "Holy Sonnet 10",
    "author": "John Donne",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Holy%20Sonnet%2010%20John%20Donne",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 68,
    "theme": "The Strange & Surreal",
    "title": "Death, be not proud",
    "author": "John Donne",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Death%2C%20be%20not%20proud%20John%20Donne",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 69,
    "theme": "Form & Experiment",
    "title": "The Flea",
    "author": "John Donne",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Flea%20John%20Donne",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 70,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Song: To Celia",
    "author": "Ben Jonson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Song%3A%20To%20Celia%20Ben%20Jonson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 71,
    "theme": "Contemporary Voices",
    "title": "To the Virgins, to Make Much of Time",
    "author": "Robert Herrick",
    "pfSearch": "https://www.poetryfoundation.org/search?query=To%20the%20Virgins%2C%20to%20Make%20Much%20of%20Time%20Robert%20Herrick",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 72,
    "theme": "The Greats",
    "title": "The Garden",
    "author": "Andrew Marvell",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Garden%20Andrew%20Marvell",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 73,
    "theme": "Learning to See",
    "title": "The Collar",
    "author": "George Herbert",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Collar%20George%20Herbert",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 74,
    "theme": "Love & Desire",
    "title": "Love (III)",
    "author": "George Herbert",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Love%20%28III%29%20George%20Herbert",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 75,
    "theme": "Nature & the Ordinary",
    "title": "The Pulley",
    "author": "George Herbert",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Pulley%20George%20Herbert",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 76,
    "theme": "Death, Grief & Memory",
    "title": "Easter Wings",
    "author": "George Herbert",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Easter%20Wings%20George%20Herbert",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 77,
    "theme": "Identity & the Self",
    "title": "When I Consider How My Light Is Spent",
    "author": "John Milton",
    "pfSearch": "https://www.poetryfoundation.org/search?query=When%20I%20Consider%20How%20My%20Light%20Is%20Spent%20John%20Milton",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 78,
    "theme": "Society, Race & Power",
    "title": "Lycidas",
    "author": "John Milton",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Lycidas%20John%20Milton",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 79,
    "theme": "History & Myth",
    "title": "Paradise Lost, Book I",
    "author": "John Milton",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Paradise%20Lost%2C%20Book%20I%20John%20Milton",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 80,
    "theme": "The Strange & Surreal",
    "title": "A Red, Red Rose",
    "author": "Robert Burns",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Red%2C%20Red%20Rose%20Robert%20Burns",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 81,
    "theme": "Form & Experiment",
    "title": "Tam o’ Shanter",
    "author": "Robert Burns",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Tam%20o%E2%80%99%20Shanter%20Robert%20Burns",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 82,
    "theme": "Spirituality, Faith & Doubt",
    "title": "To a Mouse",
    "author": "Robert Burns",
    "pfSearch": "https://www.poetryfoundation.org/search?query=To%20a%20Mouse%20Robert%20Burns",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 83,
    "theme": "Contemporary Voices",
    "title": "The Canonization",
    "author": "John Donne",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Canonization%20John%20Donne",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 84,
    "theme": "The Greats",
    "title": "London",
    "author": "William Blake",
    "pfSearch": "https://www.poetryfoundation.org/search?query=London%20William%20Blake",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 85,
    "theme": "Learning to See",
    "title": "The Chimney Sweeper",
    "author": "William Blake",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Chimney%20Sweeper%20William%20Blake",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 86,
    "theme": "Love & Desire",
    "title": "Auguries of Innocence",
    "author": "William Blake",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Auguries%20of%20Innocence%20William%20Blake",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 87,
    "theme": "Nature & the Ordinary",
    "title": "The Sick Rose",
    "author": "William Blake",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Sick%20Rose%20William%20Blake",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 88,
    "theme": "Death, Grief & Memory",
    "title": "Infant Joy",
    "author": "William Blake",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Infant%20Joy%20William%20Blake",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 89,
    "theme": "Identity & the Self",
    "title": "Infant Sorrow",
    "author": "William Blake",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Infant%20Sorrow%20William%20Blake",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 90,
    "theme": "Society, Race & Power",
    "title": "The Garden of Love",
    "author": "William Blake",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Garden%20of%20Love%20William%20Blake",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 91,
    "theme": "History & Myth",
    "title": "A Poison Tree",
    "author": "William Blake",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Poison%20Tree%20William%20Blake",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 92,
    "theme": "The Strange & Surreal",
    "title": "Holy Thursday",
    "author": "William Blake",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Holy%20Thursday%20William%20Blake",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 93,
    "theme": "Form & Experiment",
    "title": "The Rime of the Ancient Mariner",
    "author": "Samuel Taylor Coleridge",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Rime%20of%20the%20Ancient%20Mariner%20Samuel%20Taylor%20Coleridge",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 94,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Frost at Midnight",
    "author": "Samuel Taylor Coleridge",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Frost%20at%20Midnight%20Samuel%20Taylor%20Coleridge",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 95,
    "theme": "Contemporary Voices",
    "title": "Dejection: An Ode",
    "author": "Samuel Taylor Coleridge",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Dejection%3A%20An%20Ode%20Samuel%20Taylor%20Coleridge",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 96,
    "theme": "The Greats",
    "title": "To Helen",
    "author": "Edgar Allan Poe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=To%20Helen%20Edgar%20Allan%20Poe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 97,
    "theme": "Learning to See",
    "title": "A Dream Within a Dream",
    "author": "Edgar Allan Poe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Dream%20Within%20a%20Dream%20Edgar%20Allan%20Poe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 98,
    "theme": "Love & Desire",
    "title": "The Bells",
    "author": "Edgar Allan Poe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Bells%20Edgar%20Allan%20Poe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 99,
    "theme": "Nature & the Ordinary",
    "title": "Ulalume",
    "author": "Edgar Allan Poe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Ulalume%20Edgar%20Allan%20Poe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 100,
    "theme": "Death, Grief & Memory",
    "title": "The Conqueror Worm",
    "author": "Edgar Allan Poe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Conqueror%20Worm%20Edgar%20Allan%20Poe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 101,
    "theme": "Identity & the Self",
    "title": "Eldorado",
    "author": "Edgar Allan Poe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Eldorado%20Edgar%20Allan%20Poe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 102,
    "theme": "Society, Race & Power",
    "title": "The Haunted Palace",
    "author": "Edgar Allan Poe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Haunted%20Palace%20Edgar%20Allan%20Poe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 103,
    "theme": "History & Myth",
    "title": "The Lady of Shalott",
    "author": "Alfred, Lord Tennyson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Lady%20of%20Shalott%20Alfred%2C%20Lord%20Tennyson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 104,
    "theme": "The Strange & Surreal",
    "title": "Ulysses",
    "author": "Alfred, Lord Tennyson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Ulysses%20Alfred%2C%20Lord%20Tennyson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 105,
    "theme": "Form & Experiment",
    "title": "In Memoriam A.H.H.",
    "author": "Alfred, Lord Tennyson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=In%20Memoriam%20A.H.H.%20Alfred%2C%20Lord%20Tennyson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 106,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Tithonus",
    "author": "Alfred, Lord Tennyson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Tithonus%20Alfred%2C%20Lord%20Tennyson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 107,
    "theme": "Contemporary Voices",
    "title": "Crossing the Bar",
    "author": "Alfred, Lord Tennyson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Crossing%20the%20Bar%20Alfred%2C%20Lord%20Tennyson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 108,
    "theme": "The Greats",
    "title": "Break, Break, Break",
    "author": "Alfred, Lord Tennyson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Break%2C%20Break%2C%20Break%20Alfred%2C%20Lord%20Tennyson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 109,
    "theme": "Learning to See",
    "title": "To Marguerite—Continued",
    "author": "Matthew Arnold",
    "pfSearch": "https://www.poetryfoundation.org/search?query=To%20Marguerite%E2%80%94Continued%20Matthew%20Arnold",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 110,
    "theme": "Love & Desire",
    "title": "The Scholar-Gipsy",
    "author": "Matthew Arnold",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Scholar-Gipsy%20Matthew%20Arnold",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 111,
    "theme": "Nature & the Ordinary",
    "title": "The Darkling Thrush",
    "author": "Thomas Hardy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Darkling%20Thrush%20Thomas%20Hardy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 112,
    "theme": "Death, Grief & Memory",
    "title": "Neutral Tones",
    "author": "Thomas Hardy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Neutral%20Tones%20Thomas%20Hardy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 113,
    "theme": "Identity & the Self",
    "title": "The Voice",
    "author": "Thomas Hardy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Voice%20Thomas%20Hardy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 114,
    "theme": "Society, Race & Power",
    "title": "During Wind and Rain",
    "author": "Thomas Hardy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=During%20Wind%20and%20Rain%20Thomas%20Hardy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 115,
    "theme": "History & Myth",
    "title": "Hap",
    "author": "Thomas Hardy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Hap%20Thomas%20Hardy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 116,
    "theme": "The Strange & Surreal",
    "title": "Ah, Are You Digging on My Grave?",
    "author": "Thomas Hardy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Ah%2C%20Are%20You%20Digging%20on%20My%20Grave%3F%20Thomas%20Hardy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 117,
    "theme": "Form & Experiment",
    "title": "We Wear the Mask",
    "author": "Paul Laurence Dunbar",
    "pfSearch": "https://www.poetryfoundation.org/search?query=We%20Wear%20the%20Mask%20Paul%20Laurence%20Dunbar",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 118,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Sympathy",
    "author": "Paul Laurence Dunbar",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Sympathy%20Paul%20Laurence%20Dunbar",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 119,
    "theme": "Contemporary Voices",
    "title": "Douglass",
    "author": "Paul Laurence Dunbar",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Douglass%20Paul%20Laurence%20Dunbar",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 120,
    "theme": "The Greats",
    "title": "Incident",
    "author": "Countee Cullen",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Incident%20Countee%20Cullen",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 121,
    "theme": "Learning to See",
    "title": "Yet Do I Marvel",
    "author": "Countee Cullen",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Yet%20Do%20I%20Marvel%20Countee%20Cullen",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 122,
    "theme": "Love & Desire",
    "title": "Any Human to Another",
    "author": "Countee Cullen",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Any%20Human%20to%20Another%20Countee%20Cullen",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 123,
    "theme": "Nature & the Ordinary",
    "title": "The Tropics in New York",
    "author": "Claude McKay",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Tropics%20in%20New%20York%20Claude%20McKay",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 124,
    "theme": "Death, Grief & Memory",
    "title": "If We Must Die",
    "author": "Claude McKay",
    "pfSearch": "https://www.poetryfoundation.org/search?query=If%20We%20Must%20Die%20Claude%20McKay",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 125,
    "theme": "Identity & the Self",
    "title": "America",
    "author": "Claude McKay",
    "pfSearch": "https://www.poetryfoundation.org/search?query=America%20Claude%20McKay",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 126,
    "theme": "Society, Race & Power",
    "title": "The White House",
    "author": "Claude McKay",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20White%20House%20Claude%20McKay",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 127,
    "theme": "History & Myth",
    "title": "The Harlem Dancer",
    "author": "Claude McKay",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Harlem%20Dancer%20Claude%20McKay",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 128,
    "theme": "The Strange & Surreal",
    "title": "Mother to Son",
    "author": "Langston Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Mother%20to%20Son%20Langston%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 129,
    "theme": "Form & Experiment",
    "title": "Theme for English B",
    "author": "Langston Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Theme%20for%20English%20B%20Langston%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 130,
    "theme": "Spirituality, Faith & Doubt",
    "title": "I, Too",
    "author": "Langston Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=I%2C%20Too%20Langston%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 131,
    "theme": "Contemporary Voices",
    "title": "The Weary Blues",
    "author": "Langston Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Weary%20Blues%20Langston%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 132,
    "theme": "The Greats",
    "title": "Ballad of the Landlord",
    "author": "Langston Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Ballad%20of%20the%20Landlord%20Langston%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 133,
    "theme": "Learning to See",
    "title": "Life is Fine",
    "author": "Langston Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Life%20is%20Fine%20Langston%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 134,
    "theme": "Love & Desire",
    "title": "Dream Variations",
    "author": "Langston Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Dream%20Variations%20Langston%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 135,
    "theme": "Nature & the Ordinary",
    "title": "The Bean Eaters",
    "author": "Gwendolyn Brooks",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Bean%20Eaters%20Gwendolyn%20Brooks",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 136,
    "theme": "Death, Grief & Memory",
    "title": "kitchenette building",
    "author": "Gwendolyn Brooks",
    "pfSearch": "https://www.poetryfoundation.org/search?query=kitchenette%20building%20Gwendolyn%20Brooks",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 137,
    "theme": "Identity & the Self",
    "title": "Beverly Hills, Chicago",
    "author": "Gwendolyn Brooks",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Beverly%20Hills%2C%20Chicago%20Gwendolyn%20Brooks",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 138,
    "theme": "Society, Race & Power",
    "title": "The Mother",
    "author": "Gwendolyn Brooks",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Mother%20Gwendolyn%20Brooks",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 139,
    "theme": "History & Myth",
    "title": "The Last Quatrain of the Ballad of Emmett Till",
    "author": "Gwendolyn Brooks",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Last%20Quatrain%20of%20the%20Ballad%20of%20Emmett%20Till%20Gwendolyn%20Brooks",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 140,
    "theme": "The Strange & Surreal",
    "title": "truth",
    "author": "Gwendolyn Brooks",
    "pfSearch": "https://www.poetryfoundation.org/search?query=truth%20Gwendolyn%20Brooks",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 141,
    "theme": "Form & Experiment",
    "title": "anyone lived in a pretty how town",
    "author": "e. e. cummings",
    "pfSearch": "https://www.poetryfoundation.org/search?query=anyone%20lived%20in%20a%20pretty%20how%20town%20e.%20e.%20cummings",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 142,
    "theme": "Spirituality, Faith & Doubt",
    "title": "i carry your heart with me",
    "author": "e. e. cummings",
    "pfSearch": "https://www.poetryfoundation.org/search?query=i%20carry%20your%20heart%20with%20me%20e.%20e.%20cummings",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 143,
    "theme": "Contemporary Voices",
    "title": "in Just-",
    "author": "e. e. cummings",
    "pfSearch": "https://www.poetryfoundation.org/search?query=in%20Just-%20e.%20e.%20cummings",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 144,
    "theme": "The Greats",
    "title": "somewhere i have never travelled, gladly beyond",
    "author": "e. e. cummings",
    "pfSearch": "https://www.poetryfoundation.org/search?query=somewhere%20i%20have%20never%20travelled%2C%20gladly%20beyond%20e.%20e.%20cummings",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 145,
    "theme": "Learning to See",
    "title": "The Cambridge Ladies Who Live in Furnished Souls",
    "author": "E. E. Cummings",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Cambridge%20Ladies%20Who%20Live%20in%20Furnished%20Souls%20E.%20E.%20Cummings",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 146,
    "theme": "Love & Desire",
    "title": "next to of course god america i",
    "author": "e. e. cummings",
    "pfSearch": "https://www.poetryfoundation.org/search?query=next%20to%20of%20course%20god%20america%20i%20e.%20e.%20cummings",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 147,
    "theme": "Nature & the Ordinary",
    "title": "This Is Just To Say",
    "author": "William Carlos Williams",
    "pfSearch": "https://www.poetryfoundation.org/search?query=This%20Is%20Just%20To%20Say%20William%20Carlos%20Williams",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 148,
    "theme": "Death, Grief & Memory",
    "title": "Spring and All",
    "author": "William Carlos Williams",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Spring%20and%20All%20William%20Carlos%20Williams",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 149,
    "theme": "Identity & the Self",
    "title": "To Elsie",
    "author": "William Carlos Williams",
    "pfSearch": "https://www.poetryfoundation.org/search?query=To%20Elsie%20William%20Carlos%20Williams",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 150,
    "theme": "Society, Race & Power",
    "title": "Danse Russe",
    "author": "William Carlos Williams",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Danse%20Russe%20William%20Carlos%20Williams",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 151,
    "theme": "History & Myth",
    "title": "Asphodel, That Greeny Flower",
    "author": "William Carlos Williams",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Asphodel%2C%20That%20Greeny%20Flower%20William%20Carlos%20Williams",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 152,
    "theme": "The Strange & Surreal",
    "title": "The Young Housewife",
    "author": "William Carlos Williams",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Young%20Housewife%20William%20Carlos%20Williams",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 153,
    "theme": "Form & Experiment",
    "title": "The Locust Tree in Flower",
    "author": "William Carlos Williams",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Locust%20Tree%20in%20Flower%20William%20Carlos%20Williams",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 154,
    "theme": "Spirituality, Faith & Doubt",
    "title": "A Sort of a Song",
    "author": "William Carlos Williams",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Sort%20of%20a%20Song%20William%20Carlos%20Williams",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 155,
    "theme": "Contemporary Voices",
    "title": "The Emperor of Ice-Cream",
    "author": "Wallace Stevens",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Emperor%20of%20Ice-Cream%20Wallace%20Stevens",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 156,
    "theme": "The Greats",
    "title": "Thirteen Ways of Looking at a Blackbird",
    "author": "Wallace Stevens",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Thirteen%20Ways%20of%20Looking%20at%20a%20Blackbird%20Wallace%20Stevens",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 157,
    "theme": "Learning to See",
    "title": "Sunday Morning",
    "author": "Wallace Stevens",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Sunday%20Morning%20Wallace%20Stevens",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 158,
    "theme": "Love & Desire",
    "title": "Anecdote of the Jar",
    "author": "Wallace Stevens",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Anecdote%20of%20the%20Jar%20Wallace%20Stevens",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 159,
    "theme": "Nature & the Ordinary",
    "title": "The Snow Man",
    "author": "Wallace Stevens",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Snow%20Man%20Wallace%20Stevens",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 160,
    "theme": "Death, Grief & Memory",
    "title": "The Idea of Order at Key West",
    "author": "Wallace Stevens",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Idea%20of%20Order%20at%20Key%20West%20Wallace%20Stevens",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 161,
    "theme": "Identity & the Self",
    "title": "Of Modern Poetry",
    "author": "Wallace Stevens",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Of%20Modern%20Poetry%20Wallace%20Stevens",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 162,
    "theme": "Society, Race & Power",
    "title": "The Death of a Soldier",
    "author": "Wallace Stevens",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Death%20of%20a%20Soldier%20Wallace%20Stevens",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 163,
    "theme": "History & Myth",
    "title": "The Plain Sense of Things",
    "author": "Wallace Stevens",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Plain%20Sense%20of%20Things%20Wallace%20Stevens",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 164,
    "theme": "The Strange & Surreal",
    "title": "The Well Dressed Man with a Beard",
    "author": "Wallace Stevens",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Well%20Dressed%20Man%20with%20a%20Beard%20Wallace%20Stevens",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 165,
    "theme": "Form & Experiment",
    "title": "Sestina",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Sestina%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 166,
    "theme": "Spirituality, Faith & Doubt",
    "title": "In the Waiting Room",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=In%20the%20Waiting%20Room%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 167,
    "theme": "Contemporary Voices",
    "title": "The Moose",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Moose%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 168,
    "theme": "The Greats",
    "title": "Filling Station",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Filling%20Station%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 169,
    "theme": "Learning to See",
    "title": "At the Fishhouses",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=At%20the%20Fishhouses%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 170,
    "theme": "Love & Desire",
    "title": "The Bight",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Bight%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 171,
    "theme": "Nature & the Ordinary",
    "title": "The Map",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Map%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 172,
    "theme": "Death, Grief & Memory",
    "title": "Questions of Travel",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Questions%20of%20Travel%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 173,
    "theme": "Identity & the Self",
    "title": "The Man-Moth",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Man-Moth%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 174,
    "theme": "Society, Race & Power",
    "title": "Insomnia",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Insomnia%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 175,
    "theme": "History & Myth",
    "title": "The Armadillo",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Armadillo%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 176,
    "theme": "The Strange & Surreal",
    "title": "The Shampoo",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Shampoo%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 177,
    "theme": "Form & Experiment",
    "title": "Sonnet",
    "author": "Elizabeth Bishop",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Sonnet%20Elizabeth%20Bishop",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 178,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Ariel",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Ariel%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 179,
    "theme": "Contemporary Voices",
    "title": "Morning Song",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Morning%20Song%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 180,
    "theme": "The Greats",
    "title": "Tulips",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Tulips%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 181,
    "theme": "Learning to See",
    "title": "Blackberrying",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Blackberrying%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 182,
    "theme": "Love & Desire",
    "title": "The Colossus",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Colossus%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 183,
    "theme": "Nature & the Ordinary",
    "title": "Nick and the Candlestick",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Nick%20and%20the%20Candlestick%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 184,
    "theme": "Death, Grief & Memory",
    "title": "Elm",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Elm%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 185,
    "theme": "Identity & the Self",
    "title": "Edge",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Edge%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 186,
    "theme": "Society, Race & Power",
    "title": "Poppies in October",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Poppies%20in%20October%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 187,
    "theme": "History & Myth",
    "title": "The Moon and the Yew Tree",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Moon%20and%20the%20Yew%20Tree%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 188,
    "theme": "The Strange & Surreal",
    "title": "The Night Dances",
    "author": "Sylvia Plath",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Night%20Dances%20Sylvia%20Plath",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 189,
    "theme": "Form & Experiment",
    "title": "The Thought-Fox",
    "author": "Ted Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Thought-Fox%20Ted%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 190,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Hawk Roosting",
    "author": "Ted Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Hawk%20Roosting%20Ted%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 191,
    "theme": "Contemporary Voices",
    "title": "Pike",
    "author": "Ted Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Pike%20Ted%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 192,
    "theme": "The Greats",
    "title": "Wind",
    "author": "Ted Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Wind%20Ted%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 193,
    "theme": "Learning to See",
    "title": "The Jaguar",
    "author": "Ted Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Jaguar%20Ted%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 194,
    "theme": "Love & Desire",
    "title": "Snowdrop",
    "author": "Ted Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Snowdrop%20Ted%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 195,
    "theme": "Nature & the Ordinary",
    "title": "The Horses",
    "author": "Ted Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Horses%20Ted%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 196,
    "theme": "Death, Grief & Memory",
    "title": "Bayonet Charge",
    "author": "Ted Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Bayonet%20Charge%20Ted%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 197,
    "theme": "Identity & the Self",
    "title": "Crow's Song",
    "author": "Ted Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Crow%27s%20Song%20Ted%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 198,
    "theme": "Society, Race & Power",
    "title": "Birthday Letters",
    "author": "Ted Hughes",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Birthday%20Letters%20Ted%20Hughes",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 199,
    "theme": "History & Myth",
    "title": "Mock Orange",
    "author": "Louise Glück",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Mock%20Orange%20Louise%20Gl%C3%BCck",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 200,
    "theme": "The Strange & Surreal",
    "title": "The Wild Iris",
    "author": "Louise Glück",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Wild%20Iris%20Louise%20Gl%C3%BCck",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 201,
    "theme": "Form & Experiment",
    "title": "Vespers",
    "author": "Louise Glück",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Vespers%20Louise%20Gl%C3%BCck",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 202,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Nostos",
    "author": "Louise Glück",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Nostos%20Louise%20Gl%C3%BCck",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 203,
    "theme": "Contemporary Voices",
    "title": "The Drowned Children",
    "author": "Louise Glück",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Drowned%20Children%20Louise%20Gl%C3%BCck",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 204,
    "theme": "The Greats",
    "title": "All Hallows",
    "author": "Louise Glück",
    "pfSearch": "https://www.poetryfoundation.org/search?query=All%20Hallows%20Louise%20Gl%C3%BCck",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 205,
    "theme": "Learning to See",
    "title": "The School Children",
    "author": "Louise Glück",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20School%20Children%20Louise%20Gl%C3%BCck",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 206,
    "theme": "Love & Desire",
    "title": "October",
    "author": "Louise Glück",
    "pfSearch": "https://www.poetryfoundation.org/search?query=October%20Louise%20Gl%C3%BCck",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 207,
    "theme": "Nature & the Ordinary",
    "title": "First Memory",
    "author": "Louise Glück",
    "pfSearch": "https://www.poetryfoundation.org/search?query=First%20Memory%20Louise%20Gl%C3%BCck",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 208,
    "theme": "Death, Grief & Memory",
    "title": "Archaic Torso of Apollo",
    "author": "Rainer Maria Rilke",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Archaic%20Torso%20of%20Apollo%20Rainer%20Maria%20Rilke",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 209,
    "theme": "Identity & the Self",
    "title": "The Panther",
    "author": "Rainer Maria Rilke",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Panther%20Rainer%20Maria%20Rilke",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 210,
    "theme": "Society, Race & Power",
    "title": "The Duino Elegies: First Elegy",
    "author": "Rainer Maria Rilke",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Duino%20Elegies%3A%20First%20Elegy%20Rainer%20Maria%20Rilke",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 211,
    "theme": "History & Myth",
    "title": "Autumn Day",
    "author": "Rainer Maria Rilke",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Autumn%20Day%20Rainer%20Maria%20Rilke",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 212,
    "theme": "The Strange & Surreal",
    "title": "The Book of Hours: Book One, Poem 1",
    "author": "Rainer Maria Rilke",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Book%20of%20Hours%3A%20Book%20One%2C%20Poem%201%20Rainer%20Maria%20Rilke",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 213,
    "theme": "Form & Experiment",
    "title": "The Guest House",
    "author": "Rumi",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Guest%20House%20Rumi",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 214,
    "theme": "Spirituality, Faith & Doubt",
    "title": "The Reed Flute’s Song",
    "author": "Rumi",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Reed%20Flute%E2%80%99s%20Song%20Rumi",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 215,
    "theme": "Contemporary Voices",
    "title": "Love Dogs",
    "author": "Rumi",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Love%20Dogs%20Rumi",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 216,
    "theme": "The Greats",
    "title": "Only Breath",
    "author": "Rumi",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Only%20Breath%20Rumi",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 217,
    "theme": "Learning to See",
    "title": "The Minute I Heard My First Love Story",
    "author": "Rumi",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Minute%20I%20Heard%20My%20First%20Love%20Story%20Rumi",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 218,
    "theme": "Love & Desire",
    "title": "A Great Wagon",
    "author": "Rumi",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Great%20Wagon%20Rumi",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 219,
    "theme": "Nature & the Ordinary",
    "title": "The Essential Rumi",
    "author": "Rumi",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Essential%20Rumi%20Rumi",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 220,
    "theme": "Death, Grief & Memory",
    "title": "The City",
    "author": "C. P. Cavafy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20City%20C.%20P.%20Cavafy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 221,
    "theme": "Identity & the Self",
    "title": "Waiting for the Barbarians",
    "author": "C. P. Cavafy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Waiting%20for%20the%20Barbarians%20C.%20P.%20Cavafy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 222,
    "theme": "Society, Race & Power",
    "title": "The First Steps",
    "author": "C. P. Cavafy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20First%20Steps%20C.%20P.%20Cavafy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 223,
    "theme": "History & Myth",
    "title": "As Much As You Can",
    "author": "C. P. Cavafy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=As%20Much%20As%20You%20Can%20C.%20P.%20Cavafy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 224,
    "theme": "The Strange & Surreal",
    "title": "The God Abandons Antony",
    "author": "C. P. Cavafy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20God%20Abandons%20Antony%20C.%20P.%20Cavafy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 225,
    "theme": "Form & Experiment",
    "title": "Sailing to Byzantium",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Sailing%20to%20Byzantium%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 226,
    "theme": "Spirituality, Faith & Doubt",
    "title": "When You Are Old",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=When%20You%20Are%20Old%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 227,
    "theme": "Contemporary Voices",
    "title": "Leda and the Swan",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Leda%20and%20the%20Swan%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 228,
    "theme": "The Greats",
    "title": "Easter 1916",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Easter%201916%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 229,
    "theme": "Learning to See",
    "title": "Among School Children",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Among%20School%20Children%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 230,
    "theme": "Love & Desire",
    "title": "Adam’s Curse",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Adam%E2%80%99s%20Curse%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 231,
    "theme": "Nature & the Ordinary",
    "title": "He Wishes for the Cloths of Heaven",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=He%20Wishes%20for%20the%20Cloths%20of%20Heaven%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 232,
    "theme": "Death, Grief & Memory",
    "title": "The Stolen Child",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Stolen%20Child%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 233,
    "theme": "Identity & the Self",
    "title": "The Song of Wandering Aengus",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Song%20of%20Wandering%20Aengus%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 234,
    "theme": "Society, Race & Power",
    "title": "In Memory of Eva Gore-Booth and Con Markievicz",
    "author": "W. B. Yeats",
    "pfSearch": "https://www.poetryfoundation.org/search?query=In%20Memory%20of%20Eva%20Gore-Booth%20and%20Con%20Markievicz%20W.%20B.%20Yeats",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 235,
    "theme": "History & Myth",
    "title": "Journey of the Magi",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Journey%20of%20the%20Magi%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 236,
    "theme": "The Strange & Surreal",
    "title": "The Hollow Men",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Hollow%20Men%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 237,
    "theme": "Form & Experiment",
    "title": "Ash-Wednesday",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Ash-Wednesday%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 238,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Four Quartets: Burnt Norton",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Four%20Quartets%3A%20Burnt%20Norton%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 239,
    "theme": "Contemporary Voices",
    "title": "The Journey of the Magi",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Journey%20of%20the%20Magi%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 240,
    "theme": "The Greats",
    "title": "Portrait of a Lady",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Portrait%20of%20a%20Lady%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 241,
    "theme": "Learning to See",
    "title": "Rhapsody on a Windy Night",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Rhapsody%20on%20a%20Windy%20Night%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 242,
    "theme": "Love & Desire",
    "title": "Preludes",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Preludes%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 243,
    "theme": "Nature & the Ordinary",
    "title": "Gerontion",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Gerontion%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 244,
    "theme": "Death, Grief & Memory",
    "title": "The Hippopotamus",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Hippopotamus%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 245,
    "theme": "Identity & the Self",
    "title": "Sweeney Among the Nightingales",
    "author": "T. S. Eliot",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Sweeney%20Among%20the%20Nightingales%20T.%20S.%20Eliot",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 246,
    "theme": "Society, Race & Power",
    "title": "In a Station of the Metro",
    "author": "Ezra Pound",
    "pfSearch": "https://www.poetryfoundation.org/search?query=In%20a%20Station%20of%20the%20Metro%20Ezra%20Pound",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 247,
    "theme": "History & Myth",
    "title": "The River-Merchant's Wife: A Letter",
    "author": "Ezra Pound",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20River-Merchant%27s%20Wife%3A%20A%20Letter%20Ezra%20Pound",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 248,
    "theme": "The Strange & Surreal",
    "title": "A Pact",
    "author": "Ezra Pound",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Pact%20Ezra%20Pound",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 249,
    "theme": "Form & Experiment",
    "title": "The Rest",
    "author": "Ezra Pound",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Rest%20Ezra%20Pound",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 250,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Hugh Selwyn Mauberley",
    "author": "Ezra Pound",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Hugh%20Selwyn%20Mauberley%20Ezra%20Pound",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 251,
    "theme": "Contemporary Voices",
    "title": "Petals",
    "author": "Amy Lowell",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Petals%20Amy%20Lowell",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 252,
    "theme": "The Greats",
    "title": "Patterns",
    "author": "Amy Lowell",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Patterns%20Amy%20Lowell",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 253,
    "theme": "Learning to See",
    "title": "A Lady",
    "author": "Amy Lowell",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Lady%20Amy%20Lowell",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 254,
    "theme": "Love & Desire",
    "title": "September, 1918",
    "author": "Amy Lowell",
    "pfSearch": "https://www.poetryfoundation.org/search?query=September%2C%201918%20Amy%20Lowell",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 255,
    "theme": "Nature & the Ordinary",
    "title": "The Taxi",
    "author": "Amy Lowell",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Taxi%20Amy%20Lowell",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 256,
    "theme": "Death, Grief & Memory",
    "title": "The Pond",
    "author": "H. D.",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Pond%20H.%20D.",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 257,
    "theme": "Identity & the Self",
    "title": "Oread",
    "author": "H. D.",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Oread%20H.%20D.",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 258,
    "theme": "Society, Race & Power",
    "title": "Sea Rose",
    "author": "H. D.",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Sea%20Rose%20H.%20D.",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 259,
    "theme": "History & Myth",
    "title": "Helen",
    "author": "H. D.",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Helen%20H.%20D.",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 260,
    "theme": "The Strange & Surreal",
    "title": "Leda",
    "author": "H. D.",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Leda%20H.%20D.",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 261,
    "theme": "Form & Experiment",
    "title": "The Pool",
    "author": "H. D.",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Pool%20H.%20D.",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 262,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Heat",
    "author": "H. D.",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Heat%20H.%20D.",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 263,
    "theme": "Contemporary Voices",
    "title": "The Garden",
    "author": "H. D.",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Garden%20H.%20D.",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 264,
    "theme": "The Greats",
    "title": "Lament",
    "author": "H. D.",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Lament%20H.%20D.",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 265,
    "theme": "Learning to See",
    "title": "Storm",
    "author": "H. D.",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Storm%20H.%20D.",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 266,
    "theme": "Love & Desire",
    "title": "The Fish",
    "author": "D. H. Lawrence",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Fish%20D.%20H.%20Lawrence",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 267,
    "theme": "Nature & the Ordinary",
    "title": "Snake",
    "author": "D. H. Lawrence",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Snake%20D.%20H.%20Lawrence",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 268,
    "theme": "Death, Grief & Memory",
    "title": "Piano",
    "author": "D. H. Lawrence",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Piano%20D.%20H.%20Lawrence",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 269,
    "theme": "Identity & the Self",
    "title": "Bavarian Gentians",
    "author": "D. H. Lawrence",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Bavarian%20Gentians%20D.%20H.%20Lawrence",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 270,
    "theme": "Society, Race & Power",
    "title": "Humming-Bird",
    "author": "D. H. Lawrence",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Humming-Bird%20D.%20H.%20Lawrence",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 271,
    "theme": "History & Myth",
    "title": "The English Are So Nice!",
    "author": "D. H. Lawrence",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20English%20Are%20So%20Nice%21%20D.%20H.%20Lawrence",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 272,
    "theme": "The Strange & Surreal",
    "title": "The Ship of Death",
    "author": "D. H. Lawrence",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Ship%20of%20Death%20D.%20H.%20Lawrence",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 273,
    "theme": "Form & Experiment",
    "title": "The Self-Unseeing",
    "author": "Thomas Hardy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Self-Unseeing%20Thomas%20Hardy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 274,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Channel Firing",
    "author": "Thomas Hardy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Channel%20Firing%20Thomas%20Hardy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 275,
    "theme": "Contemporary Voices",
    "title": "The Convergence of the Twain",
    "author": "Thomas Hardy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Convergence%20of%20the%20Twain%20Thomas%20Hardy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 276,
    "theme": "The Greats",
    "title": "The Oxen",
    "author": "Thomas Hardy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Oxen%20Thomas%20Hardy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 277,
    "theme": "Learning to See",
    "title": "After Apple-Picking",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=After%20Apple-Picking%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 278,
    "theme": "Love & Desire",
    "title": "Birches",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Birches%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 279,
    "theme": "Nature & the Ordinary",
    "title": "Fire and Ice",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Fire%20and%20Ice%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 280,
    "theme": "Death, Grief & Memory",
    "title": "Acquainted with the Night",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Acquainted%20with%20the%20Night%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 281,
    "theme": "Identity & the Self",
    "title": "Out, Out—",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Out%2C%20Out%E2%80%94%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 282,
    "theme": "Society, Race & Power",
    "title": "Home Burial",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Home%20Burial%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 283,
    "theme": "History & Myth",
    "title": "Directive",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Directive%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 284,
    "theme": "The Strange & Surreal",
    "title": "Design",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Design%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 285,
    "theme": "Form & Experiment",
    "title": "Desert Places",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Desert%20Places%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 286,
    "theme": "Spirituality, Faith & Doubt",
    "title": "The Oven Bird",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Oven%20Bird%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 287,
    "theme": "Contemporary Voices",
    "title": "Provide, Provide",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Provide%2C%20Provide%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 288,
    "theme": "The Greats",
    "title": "Choose Something Like a Star",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Choose%20Something%20Like%20a%20Star%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 289,
    "theme": "Learning to See",
    "title": "The Gift Outright",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Gift%20Outright%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 290,
    "theme": "Love & Desire",
    "title": "The Death of the Hired Man",
    "author": "Robert Frost",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Death%20of%20the%20Hired%20Man%20Robert%20Frost",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 291,
    "theme": "Nature & the Ordinary",
    "title": "When Lilacs Last in the Dooryard Bloom’d",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=When%20Lilacs%20Last%20in%20the%20Dooryard%20Bloom%E2%80%99d%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 292,
    "theme": "Death, Grief & Memory",
    "title": "I Sit and Look Out",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=I%20Sit%20and%20Look%20Out%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 293,
    "theme": "Identity & the Self",
    "title": "O Captain! My Captain!",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=O%20Captain%21%20My%20Captain%21%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 294,
    "theme": "Society, Race & Power",
    "title": "Out of the Cradle Endlessly Rocking",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Out%20of%20the%20Cradle%20Endlessly%20Rocking%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 295,
    "theme": "History & Myth",
    "title": "The Wound-Dresser",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Wound-Dresser%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 296,
    "theme": "The Strange & Surreal",
    "title": "To You",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=To%20You%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 297,
    "theme": "Form & Experiment",
    "title": "Song of the Open Road",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Song%20of%20the%20Open%20Road%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 298,
    "theme": "Spirituality, Faith & Doubt",
    "title": "There Was a Child Went Forth",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=There%20Was%20a%20Child%20Went%20Forth%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 299,
    "theme": "Contemporary Voices",
    "title": "I Sing the Body Electric",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=I%20Sing%20the%20Body%20Electric%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 300,
    "theme": "The Greats",
    "title": "The Sleepers",
    "author": "Walt Whitman",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Sleepers%20Walt%20Whitman",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 301,
    "theme": "Learning to See",
    "title": "A Supermarket in California",
    "author": "Allen Ginsberg",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Supermarket%20in%20California%20Allen%20Ginsberg",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 302,
    "theme": "Love & Desire",
    "title": "Howl",
    "author": "Allen Ginsberg",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Howl%20Allen%20Ginsberg",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 303,
    "theme": "Nature & the Ordinary",
    "title": "America",
    "author": "Allen Ginsberg",
    "pfSearch": "https://www.poetryfoundation.org/search?query=America%20Allen%20Ginsberg",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 304,
    "theme": "Death, Grief & Memory",
    "title": "A Footnote to Howl",
    "author": "Allen Ginsberg",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Footnote%20to%20Howl%20Allen%20Ginsberg",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 305,
    "theme": "Identity & the Self",
    "title": "Song",
    "author": "Allen Ginsberg",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Song%20Allen%20Ginsberg",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 306,
    "theme": "Society, Race & Power",
    "title": "Sunflower Sutra",
    "author": "Allen Ginsberg",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Sunflower%20Sutra%20Allen%20Ginsberg",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 307,
    "theme": "History & Myth",
    "title": "Kaddish",
    "author": "Allen Ginsberg",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Kaddish%20Allen%20Ginsberg",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 308,
    "theme": "The Strange & Surreal",
    "title": "The Day Lady Died",
    "author": "Frank O'Hara",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Day%20Lady%20Died%20Frank%20O%27Hara",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 309,
    "theme": "Form & Experiment",
    "title": "Having a Coke with You",
    "author": "Frank O'Hara",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Having%20a%20Coke%20with%20You%20Frank%20O%27Hara",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 310,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Why I Am Not a Painter",
    "author": "Frank O'Hara",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Why%20I%20Am%20Not%20a%20Painter%20Frank%20O%27Hara",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 311,
    "theme": "Contemporary Voices",
    "title": "Meditations in an Emergency",
    "author": "Frank O'Hara",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Meditations%20in%20an%20Emergency%20Frank%20O%27Hara",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 312,
    "theme": "The Greats",
    "title": "To the Film Industry in Crisis",
    "author": "Frank O'Hara",
    "pfSearch": "https://www.poetryfoundation.org/search?query=To%20the%20Film%20Industry%20in%20Crisis%20Frank%20O%27Hara",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 313,
    "theme": "Learning to See",
    "title": "A Step Away from Them",
    "author": "Frank O'Hara",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Step%20Away%20from%20Them%20Frank%20O%27Hara",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 314,
    "theme": "Love & Desire",
    "title": "Personal Poem",
    "author": "Frank O'Hara",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Personal%20Poem%20Frank%20O%27Hara",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 315,
    "theme": "Nature & the Ordinary",
    "title": "Wild Geese",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Wild%20Geese%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 316,
    "theme": "Death, Grief & Memory",
    "title": "The Journey",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Journey%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 317,
    "theme": "Identity & the Self",
    "title": "Mindful",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Mindful%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 318,
    "theme": "Society, Race & Power",
    "title": "Sleeping in the Forest",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Sleeping%20in%20the%20Forest%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 319,
    "theme": "History & Myth",
    "title": "The Uses of Sorrow",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Uses%20of%20Sorrow%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 320,
    "theme": "The Strange & Surreal",
    "title": "The Swan",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Swan%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 321,
    "theme": "Form & Experiment",
    "title": "The Ponds",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Ponds%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 322,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Peonies",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Peonies%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 323,
    "theme": "Contemporary Voices",
    "title": "The Moths",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Moths%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 324,
    "theme": "The Greats",
    "title": "A Poetry Reading",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Poetry%20Reading%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 325,
    "theme": "Learning to See",
    "title": "The World I Live In",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20World%20I%20Live%20In%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 326,
    "theme": "Love & Desire",
    "title": "Singapore",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Singapore%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 327,
    "theme": "Nature & the Ordinary",
    "title": "Messenger",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Messenger%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 328,
    "theme": "Death, Grief & Memory",
    "title": "The Storm",
    "author": "Mary Oliver",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Storm%20Mary%20Oliver",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 329,
    "theme": "Identity & the Self",
    "title": "Good Bones",
    "author": "Maggie Smith",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Good%20Bones%20Maggie%20Smith",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 330,
    "theme": "Society, Race & Power",
    "title": "The Map-Woman",
    "author": "Carol Ann Duffy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Map-Woman%20Carol%20Ann%20Duffy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 331,
    "theme": "History & Myth",
    "title": "Valentine",
    "author": "Carol Ann Duffy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Valentine%20Carol%20Ann%20Duffy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 332,
    "theme": "The Strange & Surreal",
    "title": "Prayer",
    "author": "Carol Ann Duffy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Prayer%20Carol%20Ann%20Duffy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 333,
    "theme": "Form & Experiment",
    "title": "Havisham",
    "author": "Carol Ann Duffy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Havisham%20Carol%20Ann%20Duffy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 334,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Before You Were Mine",
    "author": "Carol Ann Duffy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Before%20You%20Were%20Mine%20Carol%20Ann%20Duffy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 335,
    "theme": "Contemporary Voices",
    "title": "The Dolphins",
    "author": "Carol Ann Duffy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Dolphins%20Carol%20Ann%20Duffy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 336,
    "theme": "The Greats",
    "title": "War Photographer",
    "author": "Carol Ann Duffy",
    "pfSearch": "https://www.poetryfoundation.org/search?query=War%20Photographer%20Carol%20Ann%20Duffy",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 337,
    "theme": "Learning to See",
    "title": "Not Waving but Drowning",
    "author": "Stevie Smith",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Not%20Waving%20but%20Drowning%20Stevie%20Smith",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 338,
    "theme": "Love & Desire",
    "title": "What the Living Do",
    "author": "Marie Howe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=What%20the%20Living%20Do%20Marie%20Howe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 339,
    "theme": "Nature & the Ordinary",
    "title": "Happenstance",
    "author": "Marie Howe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Happenstance%20Marie%20Howe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 340,
    "theme": "Death, Grief & Memory",
    "title": "After the Diagnosis",
    "author": "Marie Howe",
    "pfSearch": "https://www.poetryfoundation.org/search?query=After%20the%20Diagnosis%20Marie%20Howe",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 341,
    "theme": "Identity & the Self",
    "title": "The Fish",
    "author": "Melissa Broder",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Fish%20Melissa%20Broder",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 342,
    "theme": "Society, Race & Power",
    "title": "The End of Poetry",
    "author": "Ada Limón",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20End%20of%20Poetry%20Ada%20Lim%C3%B3n",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 343,
    "theme": "History & Myth",
    "title": "How to Triumph Like a Girl",
    "author": "Ada Limón",
    "pfSearch": "https://www.poetryfoundation.org/search?query=How%20to%20Triumph%20Like%20a%20Girl%20Ada%20Lim%C3%B3n",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 344,
    "theme": "The Strange & Surreal",
    "title": "Instructions on Not Giving Up",
    "author": "Ada Limón",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Instructions%20on%20Not%20Giving%20Up%20Ada%20Lim%C3%B3n",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 345,
    "theme": "Form & Experiment",
    "title": "The Contract Says: We'd Like the Conversation to Be About You",
    "author": "Ada Limón",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Contract%20Says%3A%20We%27d%20Like%20the%20Conversation%20to%20Be%20About%20You%20Ada%20Lim%C3%B3n",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 346,
    "theme": "Spirituality, Faith & Doubt",
    "title": "The Carrying",
    "author": "Ada Limón",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Carrying%20Ada%20Lim%C3%B3n",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 347,
    "theme": "Contemporary Voices",
    "title": "The Raincoat",
    "author": "Ada Limón",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Raincoat%20Ada%20Lim%C3%B3n",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 348,
    "theme": "The Greats",
    "title": "The Leash",
    "author": "Ada Limón",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Leash%20Ada%20Lim%C3%B3n",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 349,
    "theme": "Learning to See",
    "title": "A Blessing",
    "author": "James Wright",
    "pfSearch": "https://www.poetryfoundation.org/search?query=A%20Blessing%20James%20Wright",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 350,
    "theme": "Love & Desire",
    "title": "Lying in a Hammock at William Duffy's Farm in Pine Island, Minnesota",
    "author": "James Wright",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Lying%20in%20a%20Hammock%20at%20William%20Duffy%27s%20Farm%20in%20Pine%20Island%2C%20Minnesota%20James%20Wright",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 351,
    "theme": "Nature & the Ordinary",
    "title": "Autumn Begins in Martins Ferry, Ohio",
    "author": "James Wright",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Autumn%20Begins%20in%20Martins%20Ferry%2C%20Ohio%20James%20Wright",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 352,
    "theme": "Death, Grief & Memory",
    "title": "Saint Judas",
    "author": "James Wright",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Saint%20Judas%20James%20Wright",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 353,
    "theme": "Identity & the Self",
    "title": "The Blue Terrance",
    "author": "James Wright",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Blue%20Terrance%20James%20Wright",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 354,
    "theme": "Society, Race & Power",
    "title": "This World",
    "author": "James Wright",
    "pfSearch": "https://www.poetryfoundation.org/search?query=This%20World%20James%20Wright",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 355,
    "theme": "History & Myth",
    "title": "The Writer",
    "author": "Richard Wilbur",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Writer%20Richard%20Wilbur",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 356,
    "theme": "The Strange & Surreal",
    "title": "The Death of a Toad",
    "author": "Richard Wilbur",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Death%20of%20a%20Toad%20Richard%20Wilbur",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 357,
    "theme": "Form & Experiment",
    "title": "The Mind-Reader",
    "author": "Richard Wilbur",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Mind-Reader%20Richard%20Wilbur",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 358,
    "theme": "Spirituality, Faith & Doubt",
    "title": "Love Calls Us to the Things of This World",
    "author": "Richard Wilbur",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Love%20Calls%20Us%20to%20the%20Things%20of%20This%20World%20Richard%20Wilbur",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 359,
    "theme": "Contemporary Voices",
    "title": "The Pardon",
    "author": "Richard Wilbur",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Pardon%20Richard%20Wilbur",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 360,
    "theme": "The Greats",
    "title": "Walking to Sleep",
    "author": "Richard Wilbur",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Walking%20to%20Sleep%20Richard%20Wilbur",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 361,
    "theme": "Learning to See",
    "title": "The House on the Hill",
    "author": "Edwin Arlington Robinson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20House%20on%20the%20Hill%20Edwin%20Arlington%20Robinson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 362,
    "theme": "Love & Desire",
    "title": "Richard Cory",
    "author": "Edwin Arlington Robinson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Richard%20Cory%20Edwin%20Arlington%20Robinson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 363,
    "theme": "Nature & the Ordinary",
    "title": "Miniver Cheevy",
    "author": "Edwin Arlington Robinson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Miniver%20Cheevy%20Edwin%20Arlington%20Robinson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 364,
    "theme": "Death, Grief & Memory",
    "title": "Luke Havergal",
    "author": "Edwin Arlington Robinson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=Luke%20Havergal%20Edwin%20Arlington%20Robinson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  },
  {
    "day": 365,
    "theme": "Identity & the Self",
    "title": "The Mill",
    "author": "Edwin Arlington Robinson",
    "pfSearch": "https://www.poetryfoundation.org/search?query=The%20Mill%20Edwin%20Arlington%20Robinson",
    "note": "Read the poem on Poetry Foundation, then mark today complete."
  }
];
const THEMES = ["Learning to See", "Love & Desire", "Nature & the Ordinary", "Death, Grief & Memory", "Identity & the Self", "Society, Race & Power", "History & Myth", "The Strange & Surreal", "Form & Experiment", "Spirituality, Faith & Doubt", "Contemporary Voices", "The Greats"];
const KEY = "poetry365-completed-v1";
const FAV = "poetry365-favorites-v1";

function loadSet(k) {
  try { return new Set(JSON.parse(localStorage.getItem(k) || "[]")); } catch { return new Set(); }
}
let completed = loadSet(KEY);
let favorites = loadSet(FAV);

function save() {
  localStorage.setItem(KEY, JSON.stringify([...completed]));
  localStorage.setItem(FAV, JSON.stringify([...favorites]));
}

function currentDay() {
  const start = new Date(new Date().getFullYear(),0,1);
  const now = new Date();
  return Math.min(365, Math.max(1, Math.floor((now-start)/86400000)+1));
}

function poem(day) { return POEMS.find(p => p.day === day) || POEMS[0]; }

function renderHome() {
  const d = currentDay(), p = poem(d);
  document.querySelector("#app").innerHTML = `
    <section class="hero">
      <div class="eyebrow">365 DAYS OF POETRY</div>
      <h1>${p.title}</h1>
      <p class="author">${p.author}</p>
      <span class="pill">${p.theme}</span>
      <p class="intro">Day ${d}. One poem, one theme, every day.</p>
      <div class="actions">
        <a class="primary" href="${p.pfSearch}" target="_blank" rel="noopener">Read on Poetry Foundation ↗</a>
        <button onclick="toggleComplete(${d})">${completed.has(String(d)) ? "✓ Completed" : "Mark complete"}</button>
        <button class="icon" onclick="toggleFavorite(${d})" aria-label="Favorite">${favorites.has(String(d)) ? "★" : "☆"}</button>
      </div>
    </section>
    <section class="stats">
      <div><strong>${completed.size}</strong><span>completed</span></div>
      <div><strong>${Math.round(completed.size/365*100)}%</strong><span>of the year</span></div>
      <div><strong>${365-completed.size}</strong><span>to discover</span></div>
    </section>
    <section class="today-card">
      <h2>Today's rhythm</h2>
      <p>The topic rotates every day through 12 themes, so your year keeps changing emotional and intellectual direction.</p>
      <div class="theme-strip">${THEMES.map((t,i)=>`<span class="${t===p.theme?'active':''}">${i+1} · ${t}</span>`).join("")}</div>
    </section>
  `;
}

function renderCalendar() {
  document.querySelector("#app").innerHTML = `<section class="page"><h2>Your year</h2><p class="muted">Tap a day to jump straight to its poem.</p><div class="grid">${POEMS.map(p=>`
    <button class="day ${completed.has(String(p.day))?'done':''}" onclick="showDay(${p.day})">
      <small>${p.day}</small><b>${p.title}</b><span>${p.author}</span>
    </button>`).join("")}</div></section>`;
}

function renderFavorites() {
  const favs = POEMS.filter(p=>favorites.has(String(p.day)));
  document.querySelector("#app").innerHTML = `<section class="page"><h2>Favorites</h2><p class="muted">${favs.length ? "Your saved poems." : "Tap ☆ on a poem to save it here."}</p>${favs.map(p=>`
    <article class="list-card"><span>Day ${p.day} · ${p.theme}</span><h3>${p.title}</h3><p>${p.author}</p>
    <div><a class="primary small" href="${p.pfSearch}" target="_blank" rel="noopener">Read ↗</a><button onclick="toggleFavorite(${p.day})">Remove</button></div></article>`).join("")}</section>`;
}

function showDay(day) {
  const p=poem(day);
  document.querySelector("#app").innerHTML=`<section class="hero compact"><div class="eyebrow">DAY ${day} / 365</div><span class="pill">${p.theme}</span><h1>${p.title}</h1><p class="author">${p.author}</p><p class="intro">${p.note}</p>
  <div class="actions"><a class="primary" href="${p.pfSearch}" target="_blank" rel="noopener">Find poem on Poetry Foundation ↗</a><button onclick="toggleComplete(${day})">${completed.has(String(day))?"✓ Completed":"Mark complete"}</button><button class="icon" onclick="toggleFavorite(${day})">${favorites.has(String(day))?"★":"☆"}</button></div>
  <div class="pager"><button onclick="showDay(${Math.max(1,day-1)})">← Previous</button><button onclick="showDay(${Math.min(365,day+1)})">Next →</button></div></section>`;
}

function toggleComplete(day) {
  completed.has(String(day)) ? completed.delete(String(day)) : completed.add(String(day)); save(); renderHome();
}
function toggleFavorite(day) {
  favorites.has(String(day)) ? favorites.delete(String(day)) : favorites.add(String(day)); save(); renderFavorites();
}
function route() {
  const hash=location.hash;
  if(hash==="#year") renderCalendar();
  else if(hash==="#favorites") renderFavorites();
  else if(hash.startsWith("#day-")) showDay(Number(hash.split("-")[1])||1);
  else renderHome();
}
window.addEventListener("hashchange", route); route();

if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(()=>{});}
