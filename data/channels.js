/**
 * MusicVision — Per-Year Classic MTV Broadcast Channels (1981–2009)
 * 29 dedicated year channels of classic MTV broadcasts.
 */

const DECADE_TRIVIA = {
  "80s": [
    "August 1, 1981 at 12:01 AM ET: The very first video aired on MTV was The Buggles' 'Video Killed the Radio Star'.",
    "The original five MTV VJs were Mark Goodman, Nina Blackwood, Alan Hunter, J.J. Jackson, and Martha Quinn.",
    "Early MTV used Apollo 11 moon-landing footage with a plantable MTV flag as its iconic station ID bumper.",
    "In 1981, MTV launched in roughly 2.1 million U.S. households before cable expansion made it a cultural phenomenon.",
    "Heavy Metal Mania paved the way for Headbangers Ball, which debuted on April 18, 1987."
  ],
  "90s": [
    "120 Minutes became the Sunday-night lifeline for indie, shoegaze, post-punk, and grunge.",
    "Yo! MTV Raps transformed hip-hop into a global mainstream force throughout the late 80s and 90s.",
    "Beavis and Butt-Head debuted in 1993, blending animated comedy with real music video critiques.",
    "MTV AMP (1997–2001) brought late-night electronic, IDM, drum-and-bass, and trip-hop visuals to cable TV.",
    "MTV debuted Total Request Live (TRL) in September 1998 from Times Square in New York City."
  ],
  "2000s": [
    "TRL broadcast live from the second-floor studio overlooking Times Square from 1998 to 2008.",
    "TRL's 1,000th episode aired on October 23, 2002 with Carson Daly, No Doubt, and Michelle Branch.",
    "Early-2000s MTV graphics embraced Y2K chrome, translucent glass layers, and kinetic ticker-tape lower thirds.",
    "In 2006, VH1 Classic marked MTV's 25th anniversary by rebroadcasting the original August 1, 1981 launch night."
  ]
};

window.MUSICVISION_CHANNELS = [
  // ======================== 1980s (CH 81–89) ========================
  {
    id: "y1981", number: "81", label: "CH 81", year: 1981, decadeGroup: "80s",
    name: "MTV 1981", tagline: "LAUNCH NIGHT • ORIGINAL 5 VJs", years: "1981",
    themeClass: "theme-80s", poster: "assets/images/mtv-80s-bumper.jpg", identAudio: "assets/audio/ident-80s.wav",
    trivia: DECADE_TRIVIA["80s"],
    broadcasts: [
      { id: "mtv-late-1981-original-broadcast-w-greg-kihn-band-concert-special", title: "MTV Late 1981 w/ Greg Kihn Band Concert", date: "Late 1981", year: 1981, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "Concert Special & VJ Block", woc: true, notes: "Original late-1981 cable broadcast featuring music videos, station IDs, and the Greg Kihn Band live special." },
      { id: "hd-mtv-launch-first-4-hours-original-broadcast-complete-original-rip", title: "MTV Launch: Restored HD First 4 Hours", date: "Aug 1, 1981", year: 1981, durationSec: 14400, durationLabel: "4h 00m", hostOrBlock: "Upscaled Launch Feed (16 GB)", woc: true, notes: "Restored upscale of the complete original August 1, 1981 MTV launch broadcast." },
      { id: "mtv-1981-11-19-disc-one-woc", title: "MTV: 1981-11-19 WOC", date: "1981", year: 1981, durationSec: 5400, durationLabel: "0.6 GB", hostOrBlock: "MTV 1981", woc: true, notes: "1981 MTV 1981 broadcast (0.6 GB)." },
      { id: "mtv-11-1981", title: "MTV: November 1981 [RESTORED]", date: "1981", year: 1981, durationSec: 5400, durationLabel: "0.9 GB", hostOrBlock: "MTV 1981", woc: true, notes: "1981 MTV 1981 broadcast (0.9 GB)." }
    ]
  },
  {
    id: "y1982", number: "82", label: "CH 82", year: 1982, decadeGroup: "80s",
    name: "MTV 1982", tagline: "JJ JACKSON • NINA BLACKWOOD • NEW WAVE", years: "1982",
    themeClass: "theme-80s", poster: "assets/images/mtv-80s-bumper.jpg", identAudio: "assets/audio/ident-80s.wav",
    trivia: DECADE_TRIVIA["80s"],
    broadcasts: [
      { id: "mtv-videos-december-1982", title: "MTV Holiday Videos (Dec 1982)", date: "Dec 1982", year: 1982, durationSec: 5400, durationLabel: "~1h 30m", hostOrBlock: "Early 80s Rotation", woc: true, notes: "Holiday-season 1982 MTV video block." },
      { id: "vts-01-1_20201111", title: "MTV Christmas Eve 1982 (Nina Blackwood)", date: "Dec 24, 1982", year: 1982, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "VJ Nina Blackwood", woc: true, notes: "Christmas Eve 1982 DVD-R broadcast transfer with original commercials." },
      { id: "vts-01-1_20201124_1855", title: "MTV: 2nd Annual New Years Eve Rock and Roll Ball (MTV 12/31/1982 (WOC) DVD-r)", date: "1982", year: 1982, durationSec: 5400, durationLabel: "0.2 GB", hostOrBlock: "MTV 1982", woc: true, notes: "1982 MTV 1982 broadcast (0.2 GB)." },
      { id: "screen-recording-08-20-2024-23-16-27-1", title: "MTV EARLY JULY 1982 43 MIN ORIGINAL BROADCAST ALAN HUNTER", date: "1982", year: 1982, durationSec: 5400, durationLabel: "0.2 GB", hostOrBlock: "MTV 1982", woc: true, notes: "1982 MTV 1982 broadcast (0.2 GB)." },
      { id: "frank-zappa-bio-11-mins.-the-world-is-not-ready-for-me-mtv-1982-halloween-night-", title: "Frank Zappa Bio ( 11 Mins.) The World Is Not Ready For Me MTV ( 1982) Hallowee", date: "1982", year: 1982, durationSec: 5400, durationLabel: "3.2 GB", hostOrBlock: "MTV 1982", woc: true, notes: "1982 MTV 1982 (3.2 GB)." },
      { id: "1982-mtv-special-reo-speedwagon-good-trouble", title: "1982 MTV SUNDAY SPECIAL REO SPEEDWAGON GOOD TROUBLE", date: "1982", year: 1982, durationSec: 5400, durationLabel: "0.5 GB", hostOrBlock: "MTV 1982", woc: true, notes: "1982 MTV 1982 (0.5 GB)." }
    ]
  },
  {
    id: "y1983", number: "83", label: "CH 83", year: 1983, decadeGroup: "80s",
    name: "MTV 1983", tagline: "SECOND BRITISH INVASION • SYNTHPOP", years: "1983",
    themeClass: "theme-80s", poster: "assets/images/mtv-80s-bumper.jpg", identAudio: "assets/audio/ident-80s.wav",
    trivia: DECADE_TRIVIA["80s"],
    broadcasts: [
      { id: "mtv-march-17-1983-3-1-2-hours", title: "MTV Full Broadcast (JJ Jackson)", date: "Mar 17, 1983", year: 1983, durationSec: 12600, durationLabel: "3h 30m", hostOrBlock: "VJ JJ Jackson", woc: true, notes: "Uncut 3.5-hour mid-80s aircheck hosted by JJ Jackson with period commercials and station bumpers." },
      { id: "mtv-1983-84-random-programming-part-7-", title: "MTV Random Programming (1983–84, Pt. 7)", date: "1983–84", year: 1983, durationSec: 5400, durationLabel: "2.7 GB", hostOrBlock: "Classic Rotation", woc: true, notes: "Mid-80s MTV music video block." },
      { id: "mtv-medley-1983-10-20", title: "MTV Medley (Oct 20, 1983)", date: "Oct 20, 1983", year: 1983, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "Aircheck", woc: true, notes: "October 1983 MTV medley capture." },
      { id: "mtv-uncut-broadcast-1983-15-min-alan-hunter", title: "MTV BROADCAST 1983 15 MIN ALAN HUNTER", date: "1983", year: 1983, durationSec: 5400, durationLabel: "0.9 GB", hostOrBlock: "MTV 1983", woc: true, notes: "1983 MTV 1983 broadcast (0.9 GB)." },
      { id: "20240702_20240702_0340", title: "MTV (December 1983) woc", date: "1983", year: 1983, durationSec: 5400, durationLabel: "0.4 GB", hostOrBlock: "MTV 1983", woc: true, notes: "1983 MTV 1983 (0.4 GB)." },
      { id: "1983-mtv-conceert-special-roxy-music_202308", title: "1983 MTV CONCERT SPECIAL ROXY MUSIC", date: "1983", year: 1983, durationSec: 5400, durationLabel: "4.8 GB", hostOrBlock: "MTV Concert Special", woc: true, notes: "1983 MTV Concert Special (4.8 GB)." }
    ]
  },
  {
    id: "y1984", number: "84", label: "CH 84", year: 1984, decadeGroup: "80s",
    name: "MTV 1984", tagline: "PEAK 80s POP • BETA ARCHIVE", years: "1984",
    themeClass: "theme-80s", poster: "assets/images/mtv-80s-bumper.jpg", identAudio: "assets/audio/ident-80s.wav",
    trivia: DECADE_TRIVIA["80s"],
    broadcasts: [
      { id: "mtv-2-29-84-1-hour-plus-1st-tape", title: "MTV Broadcast Block (1st Tape)", date: "Mar 1, 1984", year: 1984, durationSec: 4200, durationLabel: "1h 10m", hostOrBlock: "Prime Rotation", woc: true, notes: "Hour-plus VHS capture from peak 1984 pop/new-wave MTV rotation." },
      { id: "mtv-betavideoclips", title: "MTV BetaVideoTapes Collection", date: "1982–1984", year: 1984, durationSec: 5400, durationLabel: "~1h 30m", hostOrBlock: "Beta Archive Clips", woc: true, notes: "Vintage Betamax transfers preserving classic early-80s MTV music blocks." },
      { id: "1984-mtv-video-music-awards-new-york-mad-media-3-qfurxs-ctiu-001-240p", title: "1984 MTV Video Music Awards New York", date: "1984", year: 1984, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "MTV VMAs", woc: true, notes: "1984 MTV VMAs broadcast (0.3 GB)." },
      { id: "youtube-q6LWeVkzTTA", title: "The First MTV Top 20 Video Countdown 1984", date: "1984", year: 1984, durationSec: 5400, durationLabel: "0.1 GB", hostOrBlock: "MTV 1984", woc: true, notes: "1984 MTV 1984 broadcast (0.1 GB)." },
      { id: "b.-j.-liner-notes-mtv-d.-s.-hammersmith-odeon-concert-live-aid", title: "MTV Liner Notes (Feb 26, 1984) - Dire Straits Hammersmith Odeon Concert (June", date: "1984", year: 1984, durationSec: 5400, durationLabel: "0.6 GB", hostOrBlock: "MTV Concert Special", woc: true, notes: "1984 MTV Concert Special (0.6 GB)." },
      { id: "1984.00.00-mtv-4.5-hours-various", title: "MTV 1984-85 RANDOM CLIPS 4 1/2 HOURS", date: "1984", year: 1984, durationSec: 5400, durationLabel: "4.8 GB", hostOrBlock: "MTV 1984", woc: true, notes: "1984 MTV 1984 (4.8 GB)." }
    ]
  },
  {
    id: "y1985", number: "85", label: "CH 85", year: 1985, decadeGroup: "80s",
    name: "MTV 1985", tagline: "LIVE AID • TOP 100 • NINA & ALAN", years: "1985",
    themeClass: "theme-80s", poster: "assets/images/mtv-80s-bumper.jpg", identAudio: "assets/audio/ident-80s.wav",
    trivia: DECADE_TRIVIA["80s"],
    broadcasts: [
      { id: "1985.06.12-mtv-1.5-hours-with-vjs-nina-blackwood-alan-hunter-june-12th-1985", title: "MTV Rock 'n Roll of the 80s (Nina & Alan)", date: "Jun 12, 1985", year: 1985, durationSec: 5400, durationLabel: "1h 30m", hostOrBlock: "VJs Nina Blackwood & Alan Hunter", woc: true, notes: "Mid-1985 broadcast continuity with original VJ segments." },
      { id: "1985.12.31_MTV_Top_100_Videos_of_1985_Part_2_078-059_December_31st_1985", title: "MTV Top 100 Videos of 1985 (#78–#59)", date: "Dec 31, 1985", year: 1985, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "VJ Martha Quinn • WOC", woc: true, notes: "New Year's Eve 1985 countdown with original commercials (Campbell's, Maxell) and MTV News." },
      { id: "vts-01-1_20201014_1941", title: "MTV Top 100 Countdown of 1985 (NYE)", date: "Dec 31, 1985", year: 1985, durationSec: 5400, durationLabel: "~1h 30m", hostOrBlock: "NYE Party Special", woc: true, notes: "End-of-year 1985 video countdown capture." },
      { id: "mtv-1985-09-08-and-1987-06-punks-poseurs-special-then-an-epsode-of-the-young-ones-woc", title: "MTV 1985-09-08 + 1987-06 Punks & Poseurs special, then an episode of The Young", date: "1985", year: 1985, durationSec: 5400, durationLabel: "2.3 GB", hostOrBlock: "MTV 1985", woc: true, notes: "1985 MTV 1985 broadcast (2.3 GB)." }
    ]
  },
  {
    id: "y1986", number: "86", label: "CH 86", year: 1986, decadeGroup: "80s",
    name: "MTV 1986", tagline: "HEAVY METAL MANIA • ROCK MARATHON", years: "1986",
    themeClass: "theme-80s", poster: "assets/images/mtv-80s-bumper.jpg", identAudio: "assets/audio/ident-80s.wav",
    trivia: DECADE_TRIVIA["80s"],
    broadcasts: [
      { id: "vts-01-2_202012", title: "MTV Rock & Heavy Metal Mania VHS", date: "1986", year: 1986, durationSec: 14400, durationLabel: "~4h 00m", hostOrBlock: "Heavy Metal Mania & Rock Block", woc: true, notes: "Four-hour rock and metal-heavy MTV tape featuring the tail end of Heavy Metal Mania and classic clips." },
      { id: "mtv-1986-videos-only-and-video-compilation", title: "MTV 1986 Video Compilation", date: "1986", year: 1986, durationSec: 5400, durationLabel: "0.5 GB", hostOrBlock: "Video Block", woc: false, notes: "1986 MTV music video compilation." },
      { id: "mtv-jan-1986-martha-quinn-is-vj-and-has-some-news-videos-from-every-genre-not-a-", title: "MTV Jan 1986 (VJ Martha Quinn + News)", date: "Jan 1986", year: 1986, durationSec: 5400, durationLabel: "2.0 GB", hostOrBlock: "VJ Martha Quinn", woc: true, notes: "January 1986 multi-genre rotation with Martha Quinn and MTV News." },
      { id: "mtv-spring-break-1986", title: "MTV: Spring Break 1986", date: "1986", year: 1986, durationSec: 5400, durationLabel: "0.6 GB", hostOrBlock: "Spring Break", woc: true, notes: "1986 Spring Break broadcast (0.6 GB)." }
    ]
  },
  {
    id: "y1987", number: "87", label: "CH 87", year: 1987, decadeGroup: "80s",
    name: "MTV 1987", tagline: "1987 VMAs • 120 MINUTES • PENN & TELLER", years: "1987",
    themeClass: "theme-80s", poster: "assets/images/mtv-80s-bumper.jpg", identAudio: "assets/audio/ident-80s.wav",
    trivia: DECADE_TRIVIA["80s"],
    broadcasts: [
      { id: "1987.09.11-mtv-video-music-awards-includes-pre-game-show-with-penn-teller-4-hours-september-11-1987", title: "MTV 1987 Video Music Awards (4 Hours WOC)", date: "Sep 11, 1987", year: 1987, durationSec: 14400, durationLabel: "4h 00m", hostOrBlock: "VMAs + Penn & Teller Pre-Game", woc: true, notes: "Complete 4-hour 1987 MTV VMAs broadcast with pre-game show and original commercials." },
      { id: "1987.05.10-mtv-120-minutes-with-vj-dave-kendall-alan-hunter-may-10th-1987", title: "MTV 120 Minutes (May 10, 1987)", date: "May 10, 1987", year: 1987, durationSec: 7200, durationLabel: "2h 00m", hostOrBlock: "VJs Dave Kendall & Alan Hunter", woc: true, notes: "Classic early-era 120 Minutes broadcast from May 1987." },
      { id: "vts-01-1_20201109_2340", title: "MTV The Young Ones & 120 Minutes (1987)", date: "Aug 17, 1987", year: 1987, durationSec: 5400, durationLabel: "~1h 30m", hostOrBlock: "Late Night Block • WOC", woc: true, notes: "August 1987 broadcast with The Young Ones and 120 Minutes." },
      { id: "mtv-video-music-awards-1987", title: "MTV Video Music Awards 1987", date: "1987", year: 1987, durationSec: 5400, durationLabel: "4.1 GB", hostOrBlock: "MTV VMAs", woc: true, notes: "1987 MTV VMAs broadcast (4.1 GB)." }
    ]
  },
  {
    id: "y1988", number: "88", label: "CH 88", year: 1988, decadeGroup: "80s",
    name: "MTV 1988", tagline: "LATE 80s AIRCHECK • VHS", years: "1988",
    themeClass: "theme-80s", poster: "assets/images/mtv-80s-bumper.jpg", identAudio: "assets/audio/ident-80s.wav",
    trivia: DECADE_TRIVIA["80s"],
    broadcasts: [
      { id: "television-mtv-1988-01-fair-quality", title: "MTV January 1988 VHS Transfer", date: "Jan 1988", year: 1988, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "Late 80s Cable Feed", woc: true, notes: "Off-air home VHS cassette transfer from January 1988." },
      { id: "1988.10.15-mtv-headbangers-ball-hosted-by-yngwie-j.-malmsteen-october-15th-1988", title: "MTV Headbangers Ball (Yngwie Malmsteen)", date: "Oct 15, 1988", year: 1988, durationSec: 5400, durationLabel: "0.7 GB", hostOrBlock: "Headbangers Ball", woc: true, notes: "Classic October 1988 Headbangers Ball hosted by Yngwie J. Malmsteen." },
      { id: "met_interviews_live_collection_tv-collection_jyrki_mtv3mtvtele5yle_88-03", title: "Metallica Live & MTV Interviews (1988)", date: "1988", year: 1988, durationSec: 5400, durationLabel: "0.2 GB", hostOrBlock: "MTV Rock Special", woc: false, notes: "Metallica interview and live TV collection." },
      { id: "mtv-video-music-awards-1988", title: "MTV Video Music Awards 1988", date: "1988", year: 1988, durationSec: 5400, durationLabel: "0.7 GB", hostOrBlock: "MTV VMAs", woc: true, notes: "1988 MTV VMAs broadcast (0.7 GB)." }
    ]
  },
  {
    id: "y1989", number: "89", label: "CH 89", year: 1989, decadeGroup: "80s",
    name: "MTV 1989", tagline: "YO! MTV RAPS • END OF THE 80s", years: "1989",
    themeClass: "theme-80s", poster: "assets/images/mtv-80s-bumper.jpg", identAudio: "assets/audio/ident-80s.wav",
    trivia: DECADE_TRIVIA["80s"],
    broadcasts: [
      { id: "television-mtv-1989", title: "MTV 1989 (Yo! MTV Raps & VHS Block)", date: "1989", year: 1989, durationSec: 10800, durationLabel: "~3h 00m", hostOrBlock: "Yo! MTV Raps", woc: true, notes: "Multi-hour VHS transfer featuring original 1989 programming, segments, and commercials." },
      { id: "babylon-a.-d.-the-kid-goes-wild-1989-mtv-headbangers-ball", title: "Headbangers Ball: Babylon A.D. (1989)", date: "1989", year: 1989, durationSec: 5400, durationLabel: "30 MB", hostOrBlock: "Headbangers Ball", woc: false, notes: "Late-80s Headbangers Ball clip." },
      { id: "capture-a-4337", title: "MTV Vidcheck (July 1989)", date: "Jul 1989", year: 1989, durationSec: 5400, durationLabel: "50 MB", hostOrBlock: "Classic MTV", woc: true, notes: "July 1989 MTV broadcast snippet." },
      { id: "march201989mtvspringbreakconcertpartialrecordedoffwtvztv33", title: "March 20, 1989 MTV Spring Break Concert (Partial - recorded off WTVZ-TV 33)", date: "1989", year: 1989, durationSec: 5400, durationLabel: "1.7 GB", hostOrBlock: "Spring Break", woc: true, notes: "1989 Spring Break broadcast (1.7 GB)." },
      { id: "20240710_20240710_1818", title: "MTV Headbangers Ball (April 8, 1989) With VJ Adam Curry (AA Plus The Great Whi", date: "1989", year: 1989, durationSec: 5400, durationLabel: "1.1 GB", hostOrBlock: "MTV 1989", woc: true, notes: "1989 MTV 1989 (1.1 GB)." },
      { id: "club-mtvvma-89-vmas", title: "Club MTV August 1989 - Full Episode (w/ New Kids on the Block)", date: "1989", year: 1989, durationSec: 5400, durationLabel: "0.5 GB", hostOrBlock: "MTV 1989", woc: true, notes: "1989 MTV 1989 (0.5 GB)." }
    ]
  },

  // ======================== 1990s (CH 90–99) ========================
  {
    id: "y1990", number: "90", label: "CH 90", year: 1990, decadeGroup: "90s",
    name: "MTV 1990", tagline: "120 MINUTES • DAVE KENDALL", years: "1990",
    themeClass: "theme-90s", poster: "assets/images/mtv-90s-bumper.jpg", identAudio: "assets/audio/ident-90s.wav",
    trivia: DECADE_TRIVIA["90s"],
    broadcasts: [
      { id: "mtv-120-minutes-4-1-90-woc", title: "MTV 120 Minutes (Dave Kendall)", date: "Apr 1, 1990", year: 1990, durationSec: 7000, durationLabel: "~1h 55m", hostOrBlock: "120 Minutes", woc: true, notes: "Depeche Mode, The Cure, The Ramones, MTV News bumps, and original 1990 commercials." },
      { id: "120-minutes-april-1-1990_202409", title: "MTV 120 Minutes (Apr 1, 1990, Alt Transfer)", date: "Apr 1, 1990", year: 1990, durationSec: 5400, durationLabel: "0.7 GB", hostOrBlock: "120 Minutes", woc: true, notes: "Compact transfer of the April 1, 1990 120 Minutes episode." },
      { id: "20240803_20240803_1853", title: "MTV Broadcast Block (Jan 1990, Pt. 1)", date: "Jan 1990", year: 1990, durationSec: 5400, durationLabel: "0.5 GB", hostOrBlock: "Classic 90s Feed", woc: true, notes: "January 1990 MTV broadcast transfer." },
      { id: "1990.05.19-mtv-headbangers-ball-decade-of-metal-marathon-hosted-by-riki-rachtman", title: "1990.05.19 - MTV Headbangers Ball - Decade Of Metal Marathon Hosted by Riki Ra", date: "1990", year: 1990, durationSec: 5400, durationLabel: "1.5 GB", hostOrBlock: "Headbangers Ball", woc: true, notes: "1990 Headbangers Ball broadcast (1.5 GB)." }
    ]
  },
  {
    id: "y1991", number: "91", label: "CH 91", year: 1991, decadeGroup: "90s",
    name: "MTV 1991", tagline: "120 MINUTES • STONE ROSES • WOC", years: "1991",
    themeClass: "theme-90s", poster: "assets/images/mtv-90s-bumper.jpg", identAudio: "assets/audio/ident-90s.wav",
    trivia: DECADE_TRIVIA["90s"],
    broadcasts: [
      { id: "mtv-120-minutes-woc-3-10-91", title: "MTV 120 Minutes (Mar 10, 1991)", date: "Mar 10, 1991", year: 1991, durationSec: 7000, durationLabel: "~1h 55m", hostOrBlock: "120 Minutes • Dave Kendall", woc: true, notes: "The Stone Roses, Daniel Ash, Screaming Trees, Sisters of Mercy, bumpers, and 1991 commercials." },
      { id: "20250225_20250225_2015", title: "MTV 120 Minutes (August 4, 1991)", date: "1991", year: 1991, durationSec: 5400, durationLabel: "0.7 GB", hostOrBlock: "120 Minutes", woc: true, notes: "1991 120 Minutes broadcast (0.7 GB)." },
      { id: "1991-mtv-top-25-vhs-h-264", title: "1991 Mtv TOP Videos of all time countdown", date: "1991", year: 1991, durationSec: 5400, durationLabel: "1.9 GB", hostOrBlock: "MTV 1991", woc: true, notes: "1991 MTV 1991 broadcast (1.9 GB)." },
      { id: "vts-01-1_20260318", title: "Headbangers Ball 1991 Mtv UK (compilation)", date: "1991", year: 1991, durationSec: 5400, durationLabel: "0.1 GB", hostOrBlock: "Headbangers Ball", woc: true, notes: "1991 Headbangers Ball broadcast (0.1 GB)." },
      { id: "the-cure-unplugged-1991-mtv-euro-hd-720p-version", title: "The Cure - Unplugged 1991 [MTV Live HD 720p Version]", date: "1991", year: 1991, durationSec: 5400, durationLabel: "0.4 GB", hostOrBlock: "MTV Unplugged", woc: true, notes: "1991 MTV Unplugged (0.4 GB)." },
      { id: "1991-01-24-gb-london-mtv-unplugged-v01-720p", title: "The Cure - MTV Unplugged (9 Songs Live & Acoustic) ~ 1991", date: "1991", year: 1991, durationSec: 5400, durationLabel: "3.8 GB", hostOrBlock: "MTV Unplugged", woc: true, notes: "1991 MTV Unplugged (3.8 GB)." }
    ]
  },
  {
    id: "y1992", number: "92", label: "CH 92", year: 1992, decadeGroup: "90s",
    name: "MTV 1992", tagline: "POST-VMAs • ALT ROCK BOOM", years: "1992",
    themeClass: "theme-90s", poster: "assets/images/mtv-90s-bumper.jpg", identAudio: "assets/audio/ident-90s.wav",
    trivia: DECADE_TRIVIA["90s"],
    broadcasts: [
      { id: "mtv-120-minutes-woc-9-6-92", title: "MTV 120 Minutes (Post-VMAs)", date: "Sep 6, 1992", year: 1992, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "120 Minutes", woc: true, notes: "Post-VMA 1992 broadcast with alt-rock videos, Juliana Hatfield interview, and early-90s ad pods." },
      { id: "120_Minutes_MTV_WOC_Incomplete_1992-04-05", title: "MTV 120 Minutes (Apr 5, 1992 WOC)", date: "Apr 5, 1992", year: 1992, durationSec: 5400, durationLabel: "0.4 GB", hostOrBlock: "120 Minutes", woc: true, notes: "April 1992 120 Minutes broadcast with original commercials." },
      { id: "commercials-1992-05-mtv-2", title: "MTV Commercial Break (May 1992)", date: "May 1992", year: 1992, durationSec: 5400, durationLabel: "60 MB", hostOrBlock: "1992 Ads & Bumpers", woc: true, notes: "Period-accurate May 1992 MTV commercial pod." },
      { id: "mtv-sept-22-1992-1", title: "MTV Sept 22 1992 WOC", date: "1992", year: 1992, durationSec: 5400, durationLabel: "0.7 GB", hostOrBlock: "MTV 1992", woc: true, notes: "1992 MTV 1992 broadcast (0.7 GB)." }
    ]
  },
  {
    id: "y1993", number: "93", label: "CH 93", year: 1993, decadeGroup: "90s",
    name: "MTV 1993", tagline: "TOP 100 COUNTDOWN • NYE", years: "1993",
    themeClass: "theme-90s", poster: "assets/images/mtv-90s-bumper.jpg", identAudio: "assets/audio/ident-90s.wav",
    trivia: DECADE_TRIVIA["90s"],
    broadcasts: [
      { id: "vts-01-1_20201110", title: "MTV 1993 Top 100 (#46–#31) WOC", date: "Dec 31, 1993", year: 1993, durationSec: 5400, durationLabel: "~1h 30m", hostOrBlock: "Year-End Countdown", woc: true, notes: "New Year's Eve 1993 Top 100 countdown segment with original broadcast presentation." },
      { id: "mtv-europe_19930120-0122", title: "MTV Europe Aircheck (Jan 1993)", date: "Jan 1993", year: 1993, durationSec: 5400, durationLabel: "30 MB", hostOrBlock: "MTV Europe", woc: true, notes: "Short VHS SP capture from MTV Europe, Jan 1993." },
      { id: "michael-jackson-give-in-to-me-mtv-europe-1993-hq-sound", title: "Michael Jackson — Give In To Me (MTV Europe 1993)", date: "1993", year: 1993, durationSec: 5400, durationLabel: "0.2 GB", hostOrBlock: "MTV Europe HQ", woc: false, notes: "1993 MTV Europe HQ sound broadcast." },
      { id: "final-goo-goo-dolls-mtv-120-minutes-interview-april-18th-1993-online-video-cutter.com", title: "Goo Goo Dolls MTV 120 Minutes Interview ( April 18th, 1993)", date: "1993", year: 1993, durationSec: 5400, durationLabel: "92 MB", hostOrBlock: "120 Minutes", woc: true, notes: "1993 120 Minutes broadcast (92 MB)." },
      { id: "dailymotion-x2kxrya", title: "Nirvana - MTV Unplugged 1993", date: "1993", year: 1993, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "MTV Unplugged", woc: true, notes: "1993 MTV Unplugged (0.3 GB)." },
      { id: "nirvana_unplugged-rehearsal_sonymusicstudios_proshot", title: "Nirvana - Sony Music Studios (MTV Unplugged) Rehearsal/Soundcheck - PRO SHOT (", date: "1993", year: 1993, durationSec: 5400, durationLabel: "0.7 GB", hostOrBlock: "MTV Unplugged", woc: true, notes: "1993 MTV Unplugged (0.7 GB)." }
    ]
  },
  {
    id: "y1994", number: "94", label: "CH 94", year: 1994, decadeGroup: "90s",
    name: "MTV 1994", tagline: "BEAVIS & BUTT-HEAD • YO! • ALT NATION", years: "1994",
    themeClass: "theme-90s", poster: "assets/images/mtv-90s-bumper.jpg", identAudio: "assets/audio/ident-90s.wav",
    trivia: DECADE_TRIVIA["90s"],
    broadcasts: [
      { id: "VHSMTVBlockWOC", title: "Mid-90s Full MTV VHS Block", date: "Mid-1990s", year: 1994, durationSec: 10800, durationLabel: "~3h 00m", hostOrBlock: "Beavis & Butt-Head • Yo! • Alt Nation", woc: true, notes: "Over-the-air tape featuring The Jon Stewart Show, Beavis & Butt-Head, Yo! MTV Raps, Alternative Nation, and ads." },
      { id: "1994.00.00-yo-mtv-raps-tape-13-of-14-1994", title: "Yo! MTV Raps (1994, Tape 13)", date: "1994", year: 1994, durationSec: 5400, durationLabel: "1.0 GB", hostOrBlock: "Yo! MTV Raps", woc: true, notes: "Full 1994 Yo! MTV Raps VHS broadcast." },
      { id: "ace-of-base-dont-turn-around-mtv-europe-1994-hq-sound", title: "Ace of Base — Don't Turn Around (MTV Europe 1994)", date: "1994", year: 1994, durationSec: 5400, durationLabel: "0.1 GB", hostOrBlock: "MTV Europe HQ", woc: false, notes: "1994 MTV Europe HQ sound broadcast." },
      { id: "headbangers-ball-.-slayer-divine-intervention-tour-mtv-special-1994", title: "Headbangers Ball . Slayer - Divine Intervention Tour MTV Special ( 1994)", date: "1994", year: 1994, durationSec: 5400, durationLabel: "0.6 GB", hostOrBlock: "Headbangers Ball", woc: true, notes: "1994 Headbangers Ball broadcast (0.6 GB)." }
    ]
  },
  {
    id: "y1995", number: "95", label: "CH 95", year: 1995, decadeGroup: "90s",
    name: "MTV 1995", tagline: "DECEMBER 1995 • MID-90s VIBES", years: "1995",
    themeClass: "theme-90s", poster: "assets/images/mtv-90s-bumper.jpg", identAudio: "assets/audio/ident-90s.wav",
    trivia: DECADE_TRIVIA["90s"],
    broadcasts: [
      { id: "mtv-1295", title: "MTV Broadcast Block (Dec 1995)", date: "Dec 1995", year: 1995, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "Holiday Rotation", woc: true, notes: "Holiday-season 1995 MTV recording capturing mid-90s programming and aesthetics." },
      { id: "primus-95", title: "Primus — MTV Superock (1995)", date: "1995", year: 1995, durationSec: 5400, durationLabel: "0.6 GB", hostOrBlock: "MTV Superock", woc: true, notes: "1995 MTV Superock broadcast featuring Primus." },
      { id: "hole-mtv-unplugged-1995", title: "Hole — MTV Unplugged (1995)", date: "1995", year: 1995, durationSec: 5400, durationLabel: "0.2 GB", hostOrBlock: "MTV Unplugged", woc: false, notes: "Full 1995 Hole MTV Unplugged VHS-rip." },
      { id: "mtv-120-minutes-and-dream-time-1995-04-02", title: "MTV 120 Minutes And Dream Time (April 2, 1995)", date: "1995", year: 1995, durationSec: 5400, durationLabel: "1.0 GB", hostOrBlock: "120 Minutes", woc: true, notes: "1995 120 Minutes broadcast (1.0 GB)." }
    ]
  },
  {
    id: "y1996", number: "96", label: "CH 96", year: 1996, decadeGroup: "90s",
    name: "MTV 1996", tagline: "BEST OF 120 MINUTES • HENRY ROLLINS", years: "1996",
    themeClass: "theme-90s", poster: "assets/images/mtv-90s-bumper.jpg", identAudio: "assets/audio/ident-90s.wav",
    trivia: DECADE_TRIVIA["90s"],
    broadcasts: [
      { id: "1996.03.10-mtv-best-of-120-minutes-live-hosted-by-henry-rollins-march-10th-1996", title: "MTV Best of 120 Minutes Live (Henry Rollins)", date: "Mar 10, 1996", year: 1996, durationSec: 5400, durationLabel: "~1h 30m", hostOrBlock: "Hosted by Henry Rollins", woc: true, notes: "Acoustic and live performances from Oasis, Green Day, Nirvana, Bush, and more." },
      { id: "20240705_20240705_1111", title: "MTV Dreamtime (June 1996)", date: "Jun 1996", year: 1996, durationSec: 5400, durationLabel: "0.6 GB", hostOrBlock: "Late-Night Rotation", woc: true, notes: "June 1996 MTV Dreamtime overnight broadcast." },
      { id: "depeche-mode-enjoy-the-silence-1990-mtv-europe-1996-mtv-star-trax-2023-hq-sound", title: "Depeche Mode — Enjoy The Silence (MTV StarTrax 1996)", date: "1996", year: 1996, durationSec: 5400, durationLabel: "0.2 GB", hostOrBlock: "MTV Europe", woc: false, notes: "1996 MTV Europe StarTrax HQ sound broadcast." },
      { id: "oasis-mtv-unplugged-1996", title: "Oasis - MTV Unplugged 1996", date: "1996", year: 1996, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "MTV Unplugged", woc: true, notes: "1996 MTV Unplugged broadcast (0.3 GB)." },
      { id: "sodastereomtvunplugged", title: "Soda Stereo MTV Unplugged Comfort Y Música Para Volar 1996 ( HD 60fps)", date: "1996", year: 1996, durationSec: 5400, durationLabel: "2.2 GB", hostOrBlock: "MTV Unplugged", woc: true, notes: "1996 MTV Unplugged (2.2 GB)." },
      { id: "alice-in-chains-mtv-unplugged_202509", title: "Alice In Chains - MTV Unplugged (1996) [DVD ISO]", date: "1996", year: 1996, durationSec: 5400, durationLabel: "0.4 GB", hostOrBlock: "MTV Unplugged", woc: true, notes: "1996 MTV Unplugged (0.4 GB)." }
    ]
  },
  {
    id: "y1997", number: "97", label: "CH 97", year: 1997, decadeGroup: "90s",
    name: "MTV 1997", tagline: "MATT PINFIELD • 120 MINUTES • EUROPE", years: "1997",
    themeClass: "theme-90s", poster: "assets/images/mtv-90s-bumper.jpg", identAudio: "assets/audio/ident-90s.wav",
    trivia: DECADE_TRIVIA["90s"],
    broadcasts: [
      { id: "mtv-120-minutes-3-9-97-woc", title: "MTV 120 Minutes (Mar 9, 1997)", date: "Mar 9, 1997", year: 1997, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "Matt Pinfield • WOC", woc: true, notes: "Original commercials and historic MTV News coverage." },
      { id: "mtv-120-minutes-9-7-97-woc", title: "MTV 120 Minutes (Sneaker Pimps)", date: "Sep 7, 1997", year: 1997, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "120 Minutes • WOC", woc: true, notes: "Guest appearance by Sneaker Pimps, alt-rock videos, and complete 1997 commercials." },
      { id: "mtv-1-21-97-2", title: "MTV Full Broadcast (Jan 21, 1997)", date: "Jan 21, 1997", year: 1997, durationSec: 10800, durationLabel: "~3h 00m", hostOrBlock: "Full Day Disc Capture", woc: true, notes: "Multi-disc capture showcasing MTV's late-90s transition." },
      { id: "mtv-1997-video-1", title: "MTV Europe Dance & Charts (1997)", date: "1997", year: 1997, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "MTV Europe VHS", woc: true, notes: "International chart and weekend dance programming block." }
    ]
  },
  {
    id: "y1998", number: "98", label: "CH 98", year: 1998, decadeGroup: "90s",
    name: "MTV 1998", tagline: "AMP ELECTRONIC • 120 MINUTES", years: "1998",
    themeClass: "theme-90s", poster: "assets/images/mtv-90s-bumper.jpg", identAudio: "assets/audio/ident-90s.wav",
    trivia: DECADE_TRIVIA["90s"],
    broadcasts: [
      { id: "mtv-120-minutes-woc-7-19-98", title: "MTV 120 Minutes (Jerry Cantrell)", date: "Jul 19, 1998", year: 1998, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "120 Minutes • WOC", woc: true, notes: "Late-90s alternative block with Jerry Cantrell interview and vintage commercials." },
      { id: "mtv-amp-10-25-98-woc", title: "MTV AMP Electronic (Oct 25, 1998)", date: "Oct 25, 1998", year: 1998, durationSec: 3600, durationLabel: "~1h 00m", hostOrBlock: "AMP • Air / Faithless", woc: true, notes: "Features Air, Meat Beat Manifesto, Faithless, bumpers, and 1998 ads." },
      { id: "120_Minutes_MTV_WOC_Incomplete_1998-11-15", title: "120 Minutes MTV WOC Incomplete 1998 11 15", date: "1998", year: 1998, durationSec: 5400, durationLabel: "0.6 GB", hostOrBlock: "120 Minutes", woc: true, notes: "1998 120 Minutes broadcast (0.6 GB)." },
      { id: "mtv-amp-1998-5-of-10_202306", title: "MTV AMP (1998) 5 Of 10 WOC", date: "1998", year: 1998, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "MTV AMP", woc: true, notes: "1998 MTV AMP broadcast (0.3 GB)." }
    ]
  },
  {
    id: "y1999", number: "99", label: "CH 99", year: 1999, decadeGroup: "90s",
    name: "MTV 1999", tagline: "TRL • AMP • Y2K COUNTDOWN", years: "1999",
    themeClass: "theme-90s", poster: "assets/images/mtv-90s-bumper.jpg", identAudio: "assets/audio/ident-90s.wav",
    trivia: DECADE_TRIVIA["90s"],
    broadcasts: [
      { id: "1999dsfjrgkslfjr", title: "MTV TRL (Aug 11, 1999) WOC", date: "Aug 11, 1999", year: 1999, durationSec: 3600, durationLabel: "~1h 00m", hostOrBlock: "TRL Times Square", woc: true, notes: "Peak late-90s TRL countdown broadcast with original commercials." },
      { id: "mtv-amp-4-11-99-woc", title: "MTV AMP Electronic Showcase", date: "Apr 11, 1999", year: 1999, durationSec: 3600, durationLabel: "~1h 00m", hostOrBlock: "AMP • Underworld / UNKLE", woc: true, notes: "Features Underworld, Gus Gus, and UNKLE with original Surge/PlayStation/Target spots." },
      { id: "shakira-mtv-unplugged-1999_202408", title: "Shakira MTV Unplugged ( 1999)", date: "1999", year: 1999, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "MTV Unplugged", woc: true, notes: "1999 MTV Unplugged broadcast (0.3 GB)." },
      { id: "120_Minutes_MTV_WOC_1999-04-11", title: "120 Minutes MTV WOC 1999 04 11", date: "1999", year: 1999, durationSec: 5400, durationLabel: "0.7 GB", hostOrBlock: "120 Minutes", woc: true, notes: "1999 120 Minutes broadcast (0.7 GB)." }
    ]
  },

  // ======================== 2000s (CH 00–06) ========================
  {
    id: "y2000", number: "00", label: "CH 00", year: 2000, decadeGroup: "2000s",
    name: "MTV 2000", tagline: "SPRING BREAK • MTV BASE Y2K", years: "2000",
    themeClass: "theme-2000s", poster: "assets/images/mtv-2000s-bumper.jpg", identAudio: "assets/audio/ident-2000s.wav",
    trivia: DECADE_TRIVIA["2000s"],
    broadcasts: [
      { id: "mtv-spring-break-2000", title: "MTV Spring Break 2000", date: "Mar 2000", year: 2000, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "Spring Break Special", woc: true, notes: "Multi-hour Y2K Spring Break broadcast with live beach performances, countdowns, and original commercials." },
      { id: "mtv-base-friday-26-th-may-2000-1-1-1-1", title: "MTV Base Full Broadcast Day", date: "May 26, 2000", year: 2000, durationSec: 10800, durationLabel: "~3h 00m", hostOrBlock: "MTV Base UK", woc: true, notes: "Full captured broadcast day of MTV Base with original continuity, bumpers, and Y2K commercials." },
      { id: "30-minutes-of-trl-2000", title: "MTV - 30 Minutes of TRL (2000)", date: "2000", year: 2000, durationSec: 5400, durationLabel: "0.5 GB", hostOrBlock: "TRL", woc: true, notes: "2000 TRL broadcast (0.5 GB)." },
      { id: "tape-003-mtv-july-2000-undressed-undressed-3", title: "VHS Rip: MTV July 2000 Undressed WOC", date: "2000", year: 2000, durationSec: 5400, durationLabel: "1.4 GB", hostOrBlock: "MTV 2000", woc: true, notes: "2000 MTV 2000 broadcast (1.4 GB)." }
    ]
  },
  {
    id: "y2001", number: "01", label: "CH 01", year: 2001, decadeGroup: "2000s",
    name: "MTV 2001", tagline: "TRL • MTV MOVIE AWARDS 2001", years: "2001",
    themeClass: "theme-2000s", poster: "assets/images/mtv-2000s-bumper.jpg", identAudio: "assets/audio/ident-2000s.wav",
    trivia: DECADE_TRIVIA["2000s"],
    broadcasts: [
      { id: "mtv-trl-backstreet-boys-stuff-more-april-2001", title: "MTV TRL & Backstreet Boys (Apr 2001)", date: "Apr 2001", year: 2001, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "TRL Times Square Tape", woc: true, notes: "Full April 2001 VHS tape packed with TRL, Backstreet Boys, and MTV clips." },
      { id: "mtv-movie-awards-2001", title: "MTV Movie Awards 2001", date: "Jun 2001", year: 2001, durationSec: 5400, durationLabel: "~1h 30m", hostOrBlock: "Annual Special", woc: true, notes: "Full 2001 MTV Movie Awards broadcast." },
      { id: "trl-archive", title: "MTV TRL Total Request Live Archive (1998-2001)", date: "2001", year: 2001, durationSec: 5400, durationLabel: "1.0 GB", hostOrBlock: "TRL", woc: true, notes: "2001 TRL broadcast (1.0 GB)." },
      { id: "best-of-mtv-vma-uncensored-2001-master", title: "Best of MTV Video Music Awards Uncensored (2001) [Broadcast Master]", date: "2001", year: 2001, durationSec: 5400, durationLabel: "51 MB", hostOrBlock: "MTV VMAs", woc: true, notes: "2001 MTV VMAs broadcast (51 MB)." }
    ]
  },
  {
    id: "y2002", number: "02", label: "CH 02", year: 2002, decadeGroup: "2000s",
    name: "MTV 2002", tagline: "TRL #1000 • NO DOUBT • MARATHON", years: "2002",
    themeClass: "theme-2000s", poster: "assets/images/mtv-2000s-bumper.jpg", identAudio: "assets/audio/ident-2000s.wav",
    trivia: DECADE_TRIVIA["2000s"],
    broadcasts: [
      { id: "trl-1000", title: "MTV TRL #1000 Complete Episode", date: "Oct 23, 2002", year: 2002, durationSec: 5400, durationLabel: "~1h 30m", hostOrBlock: "Carson Daly • No Doubt • Michelle Branch", woc: true, notes: "Milestone 1,000th episode of Total Request Live featuring Carson Daly, live guests, and countdown hits." },
      { id: "MTVandVH1wow", title: "Early 2000s MTV & VH1 Marathon", date: "2000–2003", year: 2002, durationSec: 10800, durationLabel: "~3h 00m", hostOrBlock: "MTV / VH1 VHS Rip", woc: true, notes: "Long-form VHS compilation spanning early-2000s MTV and VH1 music blocks and promos." },
      { id: "mtv-dis-missed.-spring-break-2002", title: "MTV DisMissed | Spring Break Episodes / 2002", date: "2002", year: 2002, durationSec: 5400, durationLabel: "0.6 GB", hostOrBlock: "Spring Break", woc: true, notes: "2002 Spring Break broadcast (0.6 GB)." },
      { id: "lauryn-hill-mtv-unplugged-title-1", title: "Lauryn Hill MTV Unplugged 2002", date: "2002", year: 2002, durationSec: 5400, durationLabel: "1.0 GB", hostOrBlock: "MTV Unplugged", woc: true, notes: "2002 MTV Unplugged broadcast (1.0 GB)." }
    ]
  },
  {
    id: "y2003", number: "03", label: "CH 03", year: 2003, decadeGroup: "2000s",
    name: "MTV 2003", tagline: "AFTER HOURS • LATE-NIGHT VIDEOS", years: "2003",
    themeClass: "theme-2000s", poster: "assets/images/mtv-2000s-bumper.jpg", identAudio: "assets/audio/ident-2000s.wav",
    trivia: DECADE_TRIVIA["2000s"],
    broadcasts: [
      { id: "mtvvvvvvvvvv", title: "MTV After Hours (2003)", date: "2003", year: 2003, durationSec: 7200, durationLabel: "~2h 00m", hostOrBlock: "Late-Night Music Videos", woc: true, notes: "Overnight MTV music video rotation pulled straight from a 2003 broadcast tape." },
      { id: "rich-girls-poor-mudge-woc", title: "MTV Rich Girls — \"Poor Mudge\" (2003 WOC)", date: "2003", year: 2003, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "MTV Prime Time", woc: true, notes: "2003 MTV broadcast with original commercials." },
      { id: "mtv-espana-publicidad-2003", title: "MTV España Ads & Continuity (2003)", date: "2003", year: 2003, durationSec: 5400, durationLabel: "60 MB", hostOrBlock: "MTV España", woc: true, notes: "2003 MTV España commercial break." },
      { id: "youtube-DLmC1OtH_OM", title: "Mtv Vmas 2003 1", date: "2003", year: 2003, durationSec: 5400, durationLabel: "0.1 GB", hostOrBlock: "MTV VMAs", woc: true, notes: "2003 MTV VMAs broadcast (0.1 GB)." },
      { id: "mtv-select-mtv-canada-full-episode-2003-04-29-less-than-jake-live-on-release", title: "MTV Select (MTV Canada) full episode 2003-04-29 Less Than Jake & Live On Relea", date: "2003", year: 2003, durationSec: 5400, durationLabel: "0.4 GB", hostOrBlock: "MTV Concert Special", woc: true, notes: "2003 MTV Concert Special (0.4 GB)." },
      { id: "the-challenge-the-gauntlet-2003", title: "MTV RW/RR Challenge: The Gauntlet (2003) - “All or Nothing” WOC", date: "2003", year: 2003, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "MTV 2003", woc: true, notes: "2003 MTV 2003 (0.3 GB)." }
    ]
  },
  {
    id: "y2004", number: "04", label: "CH 04", year: 2004, decadeGroup: "2000s",
    name: "MTV 2004", tagline: "MTV2 • INDIE & ROCK VHS", years: "2004",
    themeClass: "theme-2000s", poster: "assets/images/mtv-2000s-bumper.jpg", identAudio: "assets/audio/ident-2000s.wav",
    trivia: DECADE_TRIVIA["2000s"],
    broadcasts: [
      { id: "music-videos-vhs-2004", title: "MTV2 / Music Videos VHS Block", date: "2004", year: 2004, durationSec: 5400, durationLabel: "~1h 30m", hostOrBlock: "MTV2 Rotation", woc: true, notes: "Mid-2000s rock, indie, and hip-hop video block taped directly from cable." },
      { id: "mtv-stream-woc-2004-fox-tv-2004-woc", title: "MTV Broadcast Stream (2004 WOC)", date: "2004", year: 2004, durationSec: 5400, durationLabel: "0.7 GB", hostOrBlock: "MTV 2004 Feed", woc: true, notes: "2004 MTV cable stream with original commercials." },
      { id: "TheVinesMTV2BillLive2004", title: "The Vines — MTV $2 Bill & MTV2 Interview (2004)", date: "Mar 12, 2004", year: 2004, durationSec: 5400, durationLabel: "60 MB", hostOrBlock: "MTV2 Rock", woc: false, notes: "March 2004 MTV $2 Bill concert clips and MTV2 interview." },
      { id: "out-kast-at-the-2004-mtv-video-music-awards", title: "OutKast at the 2004 MTV Video Music Awards", date: "2004", year: 2004, durationSec: 5400, durationLabel: "72 MB", hostOrBlock: "MTV VMAs", woc: true, notes: "2004 MTV VMAs broadcast (72 MB)." }
    ]
  },
  {
    id: "y2005", number: "05", label: "CH 05", year: 2005, decadeGroup: "2000s",
    name: "MTV 2005", tagline: "MTV2 • LIVE AT THE ASTORIA", years: "2005",
    themeClass: "theme-2000s", poster: "assets/images/mtv-2000s-bumper.jpg", identAudio: "assets/audio/ident-2000s.wav",
    trivia: DECADE_TRIVIA["2000s"],
    broadcasts: [
      { id: "mtv-2-commercial-break-may-2005", title: "MTV2 Broadcast & Commercial Break (May 2005)", date: "May 2005", year: 2005, durationSec: 1800, durationLabel: "~30m", hostOrBlock: "MTV2 • WOC", woc: true, notes: "May 2005 MTV2 broadcast capture with original commercial breaks." },
      { id: "1-byob", title: "System of a Down Live Astoria (MTV2 2005)", date: "2005", year: 2005, durationSec: 3600, durationLabel: "~1h 00m", hostOrBlock: "MTV2 Blue Logo Broadcast", woc: false, notes: "2005 MTV2 live concert broadcast from the London Astoria." },
      { id: "the-alternative-on-vh-1-classic-1", title: "The Alternative on VH1 Classic with host Eddie Trunk – Apr 2005 (not MTV 120 M", date: "2005", year: 2005, durationSec: 5400, durationLabel: "2.3 GB", hostOrBlock: "MTV 2005", woc: true, notes: "2005 MTV 2005 broadcast (2.3 GB)." },
      { id: "Constatine-trl-keanu-reeves", title: "MTV TRL BTS of 2005 film Constantine", date: "2005", year: 2005, durationSec: 5400, durationLabel: "61 MB", hostOrBlock: "TRL", woc: true, notes: "2005 TRL broadcast (61 MB)." }
    ]
  },
  {
    id: "y2006", number: "06", label: "CH 06", year: 2006, decadeGroup: "2000s",
    name: "MTV 2006", tagline: "25TH ANNIVERSARY REBROADCAST", years: "2006",
    themeClass: "theme-2000s", poster: "assets/images/mtv-2000s-bumper.jpg", identAudio: "assets/audio/ident-2000s.wav",
    trivia: DECADE_TRIVIA["2000s"],
    broadcasts: [
      { id: "hours-1-3-vh-1-c", title: "VH1 Classic: MTV 25th Anniv. Rebroadcast", date: "2006", year: 2006, durationSec: 10800, durationLabel: "3h 00m", hostOrBlock: "VH1 Classic Special", woc: true, notes: "2006 VH1 Classic television rebroadcast of the first three hours of MTV's 1981 launch." },
      { id: "mtv-movie-awards-2006", title: "MTV Movie Awards 2006", date: "2006", year: 2006, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "Annual Special", woc: false, notes: "2006 MTV Movie Awards broadcast." },
      { id: "mtv-00s-dancefloor-charts-2006-28102023", title: "MTV 00s — Dancefloor Chart (2006)", date: "2006", year: 2006, durationSec: 5400, durationLabel: "1.3 GB", hostOrBlock: "MTV Dancefloor", woc: false, notes: "2006 MTV dancefloor countdown block." },
      { id: "josharcilla_1770766532", title: "2006 MTV Video Music Awards (Full Show) (VIDEO)", date: "2006", year: 2006, durationSec: 5400, durationLabel: "0.8 GB", hostOrBlock: "MTV VMAs", woc: true, notes: "2006 MTV VMAs broadcast (0.8 GB)." },
      { id: "20260210_20260210_2351", title: "2006 MTV Video Music Awards (Full Show)  (VIDEO)", date: "2006", year: 2006, durationSec: 5400, durationLabel: "1.7 GB", hostOrBlock: "MTV 2006", woc: true, notes: "2006 MTV 2006 (1.7 GB)." },
      { id: "poptoespecial", title: "MTV-\"Popetown\"-Special - Diskussion mit Markus Kavka & Mirjam Weichselbraun (2", date: "2006", year: 2006, durationSec: 5400, durationLabel: "0.4 GB", hostOrBlock: "MTV 2006", woc: true, notes: "2006 MTV 2006 (0.4 GB)." }
    ]
  },
  {
    id: "y2007", number: "07", label: "CH 07", year: 2007, decadeGroup: "2000s",
    name: "MTV 2007", tagline: "TRL • LATE 2000s ROCK & POP", years: "2007",
    themeClass: "theme-2000s", poster: "assets/images/mtv-2000s-bumper.jpg", identAudio: "assets/audio/ident-2000s.wav",
    trivia: DECADE_TRIVIA["2000s"],
    broadcasts: [
      { id: "TRLMTVGermanyJan2007", title: "30 Seconds to Mars on TRL (Jan 2007)", date: "Jan 2007", year: 2007, durationSec: 1200, durationLabel: "~20m", hostOrBlock: "TRL MTV Germany", woc: false, notes: "2007 TRL episode featuring artist interviews and studio segments." },
      { id: "2007BestHeadliner", title: "Muse — 2007 MTV EMAs Best Headliner", date: "Nov 1, 2007", year: 2007, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "MTV EMAs Munich", woc: false, notes: "2007 MTV Europe Music Awards highlight." },
      { id: "mtv-2007-tv-stream-woc-part-1", title: "MTV 2007 TV Broadcast (Pt. 1 WOC)", date: "2007", year: 2007, durationSec: 5400, durationLabel: "5.4 GB", hostOrBlock: "MTV 2007 Feed", woc: true, notes: "Full 2007 MTV cable broadcast with original commercials." },
      { id: "mtv-italia-trl-13-07-2007", title: "Mtv Italia Trl 13 07 2007", date: "2007", year: 2007, durationSec: 5400, durationLabel: "0.8 GB", hostOrBlock: "TRL", woc: true, notes: "2007 TRL broadcast (0.8 GB)." },
      { id: "mtv-sp-2007.12.01-original", title: "モーニング娘。in 台湾 MTV Special (Morning Musume in Taiwan) Dec. 01, 2007", date: "2007", year: 2007, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "MTV 2007", woc: true, notes: "2007 MTV 2007 (0.3 GB)." }
    ]
  },
  {
    id: "y2008", number: "08", label: "CH 08", year: 2008, decadeGroup: "2000s",
    name: "MTV 2008", tagline: "MTV SPECIALS • TIME CAPSULE", years: "2008",
    themeClass: "theme-2000s", poster: "assets/images/mtv-2000s-bumper.jpg", identAudio: "assets/audio/ident-2000s.wav",
    trivia: DECADE_TRIVIA["2000s"],
    broadcasts: [
      { id: "britney-spears-for-the-record-mtv-special-2008", title: "Britney Spears: For The Record (MTV Special)", date: "Nov 2008", year: 2008, durationSec: 5400, durationLabel: "~1h 30m", hostOrBlock: "MTV Documentary Special", woc: false, notes: "Full 2008 MTV documentary special." },
      { id: "20200410_20200410_0114", title: "Noticias MTV: Cápsulas del Tiempo (15 años)", date: "Oct 2008", year: 2008, durationSec: 1800, durationLabel: "~30m", hostOrBlock: "MTV News Special", woc: false, notes: "October 2008 MTV News 15th anniversary retrospective." },
      { id: "IMQB235082", title: "Mtv Vmas 2008 2", date: "2008", year: 2008, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "MTV VMAs", woc: true, notes: "2008 MTV VMAs broadcast (0.3 GB)." },
      { id: "1020437137950", title: "2008 MTV Video Music Awards (Full Show)", date: "2008", year: 2008, durationSec: 5400, durationLabel: "0.2 GB", hostOrBlock: "MTV VMAs", woc: true, notes: "2008 MTV VMAs broadcast (0.2 GB)." },
      { id: "01.-julieta-venegas-mtv-unplugged-2008", title: "Julieta Venegas - MTV Unplugged • DVD Completo em 60 FPS (2008)", date: "2008", year: 2008, durationSec: 5400, durationLabel: "1.2 GB", hostOrBlock: "MTV Unplugged", woc: true, notes: "2008 MTV Unplugged (1.2 GB)." },
      { id: "mtv-special-sex-pop-stars-2008", title: "MTV Special: Sex! Pop!! Stars!!!, 2008 (Flashback Friday)", date: "2008", year: 2008, durationSec: 5400, durationLabel: "2.5 GB", hostOrBlock: "MTV 2008", woc: true, notes: "2008 MTV 2008 (2.5 GB)." }
    ]
  },
  {
    id: "y2009", number: "09", label: "CH 09", year: 2009, decadeGroup: "2000s",
    name: "MTV 2009", tagline: "MTV WORLD STAGE • GREEN DAY", years: "2009",
    themeClass: "theme-2000s", poster: "assets/images/mtv-2000s-bumper.jpg", identAudio: "assets/audio/ident-2000s.wav",
    trivia: DECADE_TRIVIA["2000s"],
    broadcasts: [
      { id: "youtube-iNzEPoqPHYQ", title: "Green Day Live Munich (MTV World Stage)", date: "2009", year: 2009, durationSec: 5400, durationLabel: "~1h 30m", hostOrBlock: "MTV World Stage", woc: false, notes: "Full 2009 MTV World Stage concert broadcast." },
      { id: "paparazzi-live-mtv-vmas-2009-hd", title: "Paparazzi by Lady Gaga | Live MTV VMAs 2009 HD", date: "2009", year: 2009, durationSec: 5400, durationLabel: "72 MB", hostOrBlock: "MTV VMAs", woc: true, notes: "2009 MTV VMAs broadcast (72 MB)." },
      { id: "josharcilla_1771037046", title: "2009 MTV Video Music Awards (Full Show)", date: "2009", year: 2009, durationSec: 5400, durationLabel: "0.6 GB", hostOrBlock: "MTV VMAs", woc: true, notes: "2009 MTV VMAs broadcast (0.6 GB)." },
      { id: "mtv-video-music-awards-2009-part-1_202507", title: "MTV Video Music Awards 2009", date: "2009", year: 2009, durationSec: 5400, durationLabel: "0.3 GB", hostOrBlock: "MTV VMAs", woc: true, notes: "2009 MTV VMAs broadcast (0.3 GB)." }
    ]
  }
];
