// The tour, in Pannellum's format: https://pannellum.org/documentation/examples/tour/
//
// Each line in "hotSpots" is one link:
//   pitch, yaw   where the arrow sits in this photo (up/down and left/right, in degrees)
//   text         its label
//   sceneId      the scene it opens
//   targetYaw    which way you face on arrival
//
// Extra keys, used by tour.js: map (position on the camp map); clickAreas (parts of a
// photo that open a scene); hidden (keeps a scene out of the strip); snow.

var viewer = pannellum.viewer('panorama', {
    "default": {
        "firstScene": "fire-circle",
        "author": "R. Satomi",
        "type": "equirectangular",
        "sceneFadeDuration": 1000,
        "hfov": 85,
        "minHfov": 20,
        "avoidShowingBackground": true
    },
    "escapeHTML": true,
    "scenes": {

        "fire-circle": {
            "title": "Fire Circle",
            "panorama": "photos/fire-circle.webp",
            "vaov": 52.1, "minPitch": -25.6, "maxPitch": 25.6,
            "northOffset": -33, "map": [944, 215],
            "clickAreas": [
                { "pitch": [-3.8, 8.7], "yaw": [0, 23.5], "sceneId": "easter-egg" }
            ],
            "hotSpots": [
                { "pitch": 2,    "yaw": 69.3,   "type": "scene", "text": "Outside Fire Circle Northeast", "sceneId": "outside-fire-circle-northeast", "targetYaw": 29 },
                { "pitch": 13.2, "yaw": -161.2, "type": "scene", "text": "Inside Mess Hall",              "sceneId": "inside-mess-hall",              "targetYaw": -75 },
                { "pitch": 9.1,  "yaw": 151.2,  "type": "scene", "text": "Outside Shop",                  "sceneId": "outside-shop",                  "targetYaw": -162 },
                { "pitch": 3.8,  "yaw": -59.9,  "type": "scene", "text": "Outside Fire Circle West",      "sceneId": "outside-fire-circle-west",      "targetYaw": -104 },
                { "pitch": 9.3,  "yaw": -115.4, "type": "scene", "text": "Next to Mess Hall",             "sceneId": "next-to-mess-hall",             "targetYaw": -165 }
            ]
        },

        "behind-mess-hall": {
            "title": "Behind Mess Hall",
            "panorama": "photos/behind-mess-hall.webp",
            "vaov": 51, "minPitch": -25, "maxPitch": 25,
            "northOffset": -15, "map": [944, 395],
            "hotSpots": [
                { "pitch": 0.9,  "yaw": 38.5,   "type": "scene", "text": "Outside Shop",      "sceneId": "outside-shop",      "targetYaw": 62 },
                { "pitch": -0.6, "yaw": -28.1,  "type": "scene", "text": "Next to Mess Hall", "sceneId": "next-to-mess-hall", "targetYaw": -79 },
                { "pitch": 1.3,  "yaw": -80.3,  "type": "scene", "text": "Outside TA Shanty", "sceneId": "outside-ta-shanty", "targetYaw": -104 },
                { "pitch": 2.8,  "yaw": -138.5, "type": "scene", "text": "Behind TA Shanty",  "sceneId": "behind-ta-shanty",  "targetYaw": 159 }
            ]
        },

        "behind-ta-shanty": {
            "title": "Behind TA Shanty",
            "panorama": "photos/behind-ta-shanty.webp",
            "vaov": 51, "minPitch": -25, "maxPitch": 25,
            "northOffset": -29, "map": [944, 485],
            "hotSpots": [
                { "pitch": -12.9, "yaw": -2.6,  "type": "scene", "text": "Outside TA Shanty",            "sceneId": "outside-ta-shanty",            "targetYaw": 40 },
                { "pitch": 0.1,   "yaw": 172.1, "type": "scene", "text": "Upper Camp to Zivnuska Trail", "sceneId": "upper-camp-to-zivnuska-trail", "targetYaw": 15 },
                { "pitch": -10.4, "yaw": 42.3,  "type": "scene", "text": "Behind Mess Hall",             "sceneId": "behind-mess-hall",             "targetYaw": 11 }
            ]
        },

        "bridge": {
            "title": "Bridge",
            "panorama": "photos/bridge.webp",
            "vaov": 50.4, "minPitch": -24.7, "maxPitch": 24.7,
            "northOffset": 105, "map": [145, 300],
            "hotSpots": [
                { "pitch": 0.5, "yaw": 171.1, "type": "scene", "text": "Outside Faculty 3",  "sceneId": "outside-faculty-3",  "targetYaw": 108 },
                { "pitch": 1.2, "yaw": -21.9, "type": "scene", "text": "Outside Fritz West", "sceneId": "outside-fritz-west", "targetYaw": 62 }
            ]
        },

        "outside-bunkhouse": {
            "title": "Outside Bunkhouse",
            "panorama": "photos/outside-bunkhouse.webp",
            "vaov": 51.3, "minPitch": -25.1, "maxPitch": 25.1,
            "northOffset": 94, "map": [1059, 125],
            "hotSpots": [
                { "pitch": 1.9, "yaw": 10.9,  "type": "scene", "text": "Outside Pricer's Privy South",  "sceneId": "outside-pricers-privy-south",   "targetYaw": -165 },
                { "pitch": 1.9, "yaw": -22,   "type": "scene", "text": "Outside Pricer's Privy North",  "sceneId": "outside-pricers-privy-north",   "targetYaw": -169 },
                { "pitch": 2.9, "yaw": 142.9, "type": "scene", "text": "Outside Fire Circle Northeast", "sceneId": "outside-fire-circle-northeast", "targetYaw": -154 }
            ]
        },

        "outside-pricers-privy-north": {
            "title": "Outside Pricer's Privy North",
            "panorama": "photos/outside-pricers-privy-north.webp",
            "vaov": 51.1, "minPitch": -25.1, "maxPitch": 25.1,
            "northOffset": 179, "map": [1059, 35],
            "hotSpots": [
                { "pitch": 1.4, "yaw": 1.3, "type": "scene", "text": "Outside Bunkhouse", "sceneId": "outside-bunkhouse", "targetYaw": -176 }
            ]
        },

        "inside-faculty-3": {
            "title": "Inside Faculty 3",
            "panorama": "photos/inside-faculty-3.webp",
            "vaov": 55.4, "minPitch": -27.2, "maxPitch": 27.2,
            "northOffset": 120, "map": [30, 390],
            "hotSpots": [
                { "pitch": 1.5, "yaw": -119.8, "type": "scene", "text": "Outside Faculty 3", "sceneId": "outside-faculty-3", "targetYaw": -108 }
            ]
        },

        "inside-bunkhouse": {
            "title": "Inside Bunkhouse",
            "panorama": "photos/inside-bunkhouse.webp",
            "vaov": 54.8, "minPitch": -26.9, "maxPitch": 26.9,
            "northOffset": 146, "map": [944, 35],
            "hotSpots": [
                { "pitch": -2.3, "yaw": 34, "type": "scene", "text": "Outside Fire Circle Northeast", "sceneId": "outside-fire-circle-northeast", "targetYaw": -140 }
            ]
        },

        "inside-fritz-hall": {
            "title": "Inside Fritz Hall",
            "panorama": "photos/inside-fritz-hall.webp",
            "vaov": 52.3, "minPitch": -25.6, "maxPitch": 25.6,
            "northOffset": 34, "map": [346, 368],
            "hotSpots": [
                { "pitch": 0.6,  "yaw": 130.8,  "type": "scene", "text": "Outside Fritz South", "sceneId": "outside-fritz-south", "targetYaw": -129 },
                { "pitch": -1.2, "yaw": -122.4, "type": "scene", "text": "Outside Fritz West",  "sceneId": "outside-fritz-west",  "targetYaw": -122 }
            ]
        },

        "zivnuska-to-lower-camp-north": {
            "title": "Zivnuska to Lower Camp North",
            "panorama": "photos/zivnuska-to-lower-camp-north.webp",
            "vaov": 49.8, "minPitch": -24.4, "maxPitch": 24.4,
            "northOffset": -59, "map": [542, 521],
            "hotSpots": [
                { "pitch": -5.4, "yaw": 2.4,    "type": "scene", "text": "Outside Fritz South",           "sceneId": "outside-fritz-south",           "targetYaw": 4 },
                { "pitch": 7.4,  "yaw": -169.4, "type": "scene", "text": "Zivnuska to Lower Camp Center", "sceneId": "zivnuska-to-lower-camp-center", "targetYaw": -180 }
            ]
        },

        "inside-mess-hall": {
            "title": "Inside Mess Hall",
            "panorama": "photos/inside-mess-hall.webp",
            "vaov": 51, "minPitch": -25, "maxPitch": 25,
            "northOffset": -95, "map": [944, 305],
            "hotSpots": [
                { "pitch": -1.3, "yaw": 98.8, "type": "scene", "text": "Fire Circle",       "sceneId": "fire-circle",       "targetYaw": 11 },
                { "pitch": 6.1,  "yaw": 0.6,  "type": "scene", "text": "Next to Mess Hall", "sceneId": "next-to-mess-hall", "targetYaw": -90 }
            ]
        },

        "road-from-shop-to-entrance": {
            "title": "Road from Shop to Entrance",
            "panorama": "photos/road-from-shop-to-entrance.webp",
            "vaov": 52.8, "minPitch": -25.9, "maxPitch": 25.9,
            "northOffset": 126, "map": [1174, 305],
            "hotSpots": [
                { "pitch": 1.9, "yaw": -129, "type": "scene", "text": "Outside Pricer's Privy South", "sceneId": "outside-pricers-privy-south", "targetYaw": 105 },
                { "pitch": 4.8, "yaw": 148,  "type": "scene", "text": "Outside Shop",                 "sceneId": "outside-shop",                "targetYaw": -14 }
            ]
        },

        "next-to-mess-hall": {
            "title": "Next to Mess Hall",
            "panorama": "photos/next-to-mess-hall.webp",
            "vaov": 52.3, "minPitch": -25.6, "maxPitch": 25.6,
            "northOffset": -12, "map": [829, 305],
            "hotSpots": [
                { "pitch": 7.5,  "yaw": 124.4,  "type": "scene", "text": "Inside Mess Hall",  "sceneId": "inside-mess-hall",  "targetYaw": -176 },
                { "pitch": -0.1, "yaw": 52.8,   "type": "scene", "text": "Fire Circle",       "sceneId": "fire-circle",       "targetYaw": 65 },
                { "pitch": 6.2,  "yaw": -167.4, "type": "scene", "text": "Outside TA Shanty", "sceneId": "outside-ta-shanty", "targetYaw": -111 },
                { "pitch": 6.4,  "yaw": 149.4,  "type": "scene", "text": "Behind Mess Hall",  "sceneId": "behind-mess-hall",  "targetYaw": 144 }
            ]
        },

        "upper-to-lower-camp-east": {
            "title": "Upper to Lower Camp East",
            "panorama": "photos/upper-to-lower-camp-east.webp",
            "vaov": 51.5, "minPitch": -25.2, "maxPitch": 25.2,
            "northOffset": 26, "map": [616, 292],
            "hotSpots": [
                { "pitch": 2,  "yaw": 36,     "type": "scene", "text": "Outside Branch Jail",      "sceneId": "outside-branch-jail",      "targetYaw": -57 },
                { "pitch": -4, "yaw": -163.9, "type": "scene", "text": "Upper to Lower Camp West", "sceneId": "upper-to-lower-camp-west", "targetYaw": 15 }
            ]
        },

        "zivnuska-to-lower-camp-south": {
            "title": "Zivnuska to Lower Camp South",
            "panorama": "photos/zivnuska-to-lower-camp-south.webp",
            "vaov": 49.3, "minPitch": -24.1, "maxPitch": 24.1,
            "northOffset": -2, "map": [760, 692],
            "hotSpots": [
                { "pitch": 8.3,  "yaw": 102.4, "type": "scene", "text": "Outside Zivnuska North",        "sceneId": "outside-zivnuska-north",        "targetYaw": -21 },
                { "pitch": -3.1, "yaw": -60.4, "type": "scene", "text": "Zivnuska to Lower Camp Center", "sceneId": "zivnuska-to-lower-camp-center", "targetYaw": 15 }
            ]
        },

        "zivnuska-to-lower-camp-center": {
            "title": "Zivnuska to Lower Camp Center",
            "panorama": "photos/zivnuska-to-lower-camp-center.webp",
            "vaov": 51, "minPitch": -25, "maxPitch": 25,
            "northOffset": -71, "map": [651, 606],
            "hotSpots": [
                { "pitch": 8.2,  "yaw": -160.4, "type": "scene", "text": "Zivnuska to Lower Camp South", "sceneId": "zivnuska-to-lower-camp-south", "targetYaw": 123 },
                { "pitch": -0.9, "yaw": 19.6,   "type": "scene", "text": "Zivnuska to Lower Camp North", "sceneId": "zivnuska-to-lower-camp-north", "targetYaw": 11 }
            ]
        },

        "outside-pricers-privy-south": {
            "title": "Outside Pricer's Privy South",
            "panorama": "photos/outside-pricers-privy-south.webp",
            "vaov": 51.3, "minPitch": -25.1, "maxPitch": 25.1,
            "northOffset": -85, "map": [1174, 215],
            "hotSpots": [
                { "pitch": -0.4, "yaw": 26,    "type": "scene", "text": "Outside Bunkhouse",          "sceneId": "outside-bunkhouse",          "targetYaw": -180 },
                { "pitch": 3.3,  "yaw": -87.8, "type": "scene", "text": "Road from Shop to Entrance", "sceneId": "road-from-shop-to-entrance", "targetYaw": 51 }
            ]
        },

        "outside-faculty-3": {
            "title": "Outside Faculty 3",
            "panorama": "photos/outside-faculty-3.webp",
            "vaov": 51.6, "minPitch": -25.3, "maxPitch": 25.3,
            "northOffset": -154, "map": [30, 300],
            "hotSpots": [
                { "pitch": 1.6, "yaw": 156,    "type": "scene", "text": "Inside Faculty 3", "sceneId": "inside-faculty-3", "targetYaw": 101 },
                { "pitch": 3.5, "yaw": -116.4, "type": "scene", "text": "Bridge",           "sceneId": "bridge",           "targetYaw": -25 }
            ]
        },

        "outside-faculty-2": {
            "title": "Outside Faculty 2",
            "panorama": "photos/outside-faculty-2.webp",
            "vaov": 51.6, "minPitch": -25.3, "maxPitch": 25.3,
            "northOffset": -164, "map": [260, 436],
            "hotSpots": [
                { "pitch": 2.7,  "yaw": -125.1, "type": "scene", "text": "Outside Fritz South", "sceneId": "outside-fritz-south", "targetYaw": 119 },
                { "pitch": -4.3, "yaw": -177.4, "type": "scene", "text": "Outside Fritz West",  "sceneId": "outside-fritz-west",  "targetYaw": -14 }
            ]
        },

        "outside-fire-circle-northeast": {
            "title": "Outside Fire Circle Northeast",
            "panorama": "photos/outside-fire-circle-northeast.webp",
            "vaov": 51, "minPitch": -25, "maxPitch": 25,
            "northOffset": 1, "map": [944, 125],
            "hotSpots": [
                { "pitch": -2.1, "yaw": -150.8, "type": "scene", "text": "Fire Circle",              "sceneId": "fire-circle",              "targetYaw": -129 },
                { "pitch": -0.9, "yaw": -113.3, "type": "scene", "text": "Outside Fire Circle West", "sceneId": "outside-fire-circle-west", "targetYaw": -93 },
                { "pitch": 0.5,  "yaw": 81.1,   "type": "scene", "text": "Inside Bunkhouse",         "sceneId": "inside-bunkhouse",         "targetYaw": -144 },
                { "pitch": 1.1,  "yaw": 38.4,   "type": "scene", "text": "Outside Bunkhouse",        "sceneId": "outside-bunkhouse",        "targetYaw": -14 }
            ]
        },

        "outside-fritz-south": {
            "title": "Outside Fritz South",
            "panorama": "photos/outside-fritz-south.webp",
            "vaov": 51, "minPitch": -25, "maxPitch": 25,
            "northOffset": -74, "map": [432, 436],
            "hotSpots": [
                { "pitch": -3.2, "yaw": 83.1,   "type": "scene", "text": "Inside Fritz Hall",            "sceneId": "inside-fritz-hall",            "targetYaw": -32 },
                { "pitch": 7.5,  "yaw": -144.3, "type": "scene", "text": "Zivnuska to Lower Camp North", "sceneId": "zivnuska-to-lower-camp-north", "targetYaw": -180 },
                { "pitch": -0.6, "yaw": -25.6,  "type": "scene", "text": "Outside Faculty 2",            "sceneId": "outside-faculty-2",            "targetYaw": 62 },
                { "pitch": 4.6,  "yaw": 120.6,  "type": "scene", "text": "Upper to Lower Camp West",     "sceneId": "upper-to-lower-camp-west",     "targetYaw": -180 }
            ]
        },

        "outside-shop": {
            "title": "Outside Shop",
            "panorama": "photos/outside-shop.webp",
            "vaov": 51.6, "minPitch": -25.3, "maxPitch": 25.3,
            "northOffset": -62, "map": [1059, 305],
            "hotSpots": [
                { "pitch": -3.5, "yaw": 24,    "type": "scene", "text": "Fire Circle",                "sceneId": "fire-circle",                "targetYaw": -32 },
                { "pitch": 2.9,  "yaw": -68.6, "type": "scene", "text": "Behind Mess Hall",           "sceneId": "behind-mess-hall",           "targetYaw": -82 },
                { "pitch": 1.6,  "yaw": 140,   "type": "scene", "text": "Road from Shop to Entrance", "sceneId": "road-from-shop-to-entrance", "targetYaw": -25 }
            ]
        },

        "outside-branch-jail": {
            "title": "Outside Branch Jail",
            "panorama": "photos/outside-branch-jail.webp",
            "vaov": 50.3, "minPitch": -24.6, "maxPitch": 24.6,
            "northOffset": 102, "map": [714, 215],
            "hotSpots": [
                { "pitch": -2.5, "yaw": -139.9, "type": "scene", "text": "Inside Branch Jail",       "sceneId": "inside-branch-jail",       "targetYaw": 0 },
                { "pitch": 0.5,  "yaw": -18.4,  "type": "scene", "text": "Outside Fire Circle West", "sceneId": "outside-fire-circle-west", "targetYaw": 55 },
                { "pitch": -3.3, "yaw": 136,    "type": "scene", "text": "Upper to Lower Camp East", "sceneId": "upper-to-lower-camp-east", "targetYaw": -158 }
            ]
        },

        "outside-zivnuska-north": {
            "title": "Outside Zivnuska North",
            "panorama": "photos/outside-zivnuska-north.webp",
            "vaov": 50.4, "minPitch": -24.7, "maxPitch": 24.7,
            "northOffset": -176, "map": [944, 692],
            "hotSpots": [
                { "pitch": -0.6, "yaw": 14.8,  "type": "scene", "text": "Inside Zivnuska",              "sceneId": "inside-zivnuska",              "targetYaw": 4 },
                { "pitch": -2.6, "yaw": -57.7, "type": "scene", "text": "Outside Zivnuska East",        "sceneId": "outside-zivnuska-east",        "targetYaw": 144 },
                { "pitch": 3.8,  "yaw": 177.5, "type": "scene", "text": "Upper Camp to Zivnuska Trail", "sceneId": "upper-camp-to-zivnuska-trail", "targetYaw": -172 },
                { "pitch": -6.7, "yaw": 87.4,  "type": "scene", "text": "Zivnuska to Lower Camp South", "sceneId": "zivnuska-to-lower-camp-south", "targetYaw": -61 }
            ]
        },

        "inside-branch-jail": {
            "title": "Inside Branch Jail",
            "panorama": "photos/inside-branch-jail.webp",
            "vaov": 57.8, "minPitch": -28.4, "maxPitch": 28.4,
            "northOffset": 7, "map": [714, 125],
            "hotSpots": [
                { "pitch": -11.2, "yaw": 173, "type": "scene", "text": "Outside Branch Jail", "sceneId": "outside-branch-jail", "targetYaw": -14 }
            ]
        },

        "outside-fire-circle-west": {
            "title": "Outside Fire Circle West",
            "panorama": "photos/outside-fire-circle-west.webp",
            "vaov": 51.3, "minPitch": -25.1, "maxPitch": 25.1,
            "northOffset": 7, "map": [829, 215],
            "hotSpots": [
                { "pitch": 1.8, "yaw": 49,   "type": "scene", "text": "Outside Fire Circle Northeast", "sceneId": "outside-fire-circle-northeast", "targetYaw": 55 },
                { "pitch": 0.1, "yaw": -100, "type": "scene", "text": "Outside Branch Jail",           "sceneId": "outside-branch-jail",           "targetYaw": 130 },
                { "pitch": 2.1, "yaw": 82.9, "type": "scene", "text": "Fire Circle",                   "sceneId": "fire-circle",                   "targetYaw": 137 }
            ]
        },

        "upper-to-lower-camp-west": {
            "title": "Upper to Lower Camp West",
            "panorama": "photos/upper-to-lower-camp-west.webp",
            "vaov": 50.8, "minPitch": -24.9, "maxPitch": 24.9,
            "northOffset": -127, "map": [519, 368],
            "hotSpots": [
                { "pitch": 7.6,   "yaw": -176.4, "type": "scene", "text": "Upper to Lower Camp East", "sceneId": "upper-to-lower-camp-east", "targetYaw": 33 },
                { "pitch": -14.4, "yaw": 62.8,   "type": "scene", "text": "Trail by Fritz Hall",      "sceneId": "trail-by-fritz-hall",      "targetYaw": 26 },
                { "pitch": -3.6,  "yaw": 6.8,    "type": "scene", "text": "Outside Fritz South",      "sceneId": "outside-fritz-south",      "targetYaw": -7 }
            ]
        },

        "outside-ta-shanty": {
            "title": "Outside TA Shanty",
            "panorama": "photos/outside-ta-shanty.webp",
            "vaov": 53.3, "minPitch": -26.1, "maxPitch": 26.1,
            "northOffset": -52, "map": [829, 395],
            "hotSpots": [
                { "pitch": 1.2, "yaw": 64.4,   "type": "scene", "text": "Next to Mess Hall", "sceneId": "next-to-mess-hall", "targetYaw": 51 },
                { "pitch": 2.7, "yaw": 94.6,   "type": "scene", "text": "Behind Mess Hall",  "sceneId": "behind-mess-hall",  "targetYaw": 33 },
                { "pitch": 2.7, "yaw": -149.7, "type": "scene", "text": "Behind TA Shanty",  "sceneId": "behind-ta-shanty",  "targetYaw": 173 }
            ]
        },

        "trail-by-fritz-hall": {
            "title": "Trail by Fritz Hall",
            "panorama": "photos/trail-by-fritz-hall.webp",
            "vaov": 51.4, "minPitch": -25.2, "maxPitch": 25.2,
            "northOffset": -75, "map": [432, 300],
            "hotSpots": [
                { "pitch": 4.6,  "yaw": -155.1, "type": "scene", "text": "Upper to Lower Camp West", "sceneId": "upper-to-lower-camp-west", "targetYaw": -144 },
                { "pitch": -2.2, "yaw": -17.5,  "type": "scene", "text": "Outside Fritz West",       "sceneId": "outside-fritz-west",       "targetYaw": -180 }
            ]
        },

        "upper-camp-to-zivnuska-trail": {
            "title": "Upper Camp to Zivnuska Trail",
            "panorama": "photos/upper-camp-to-zivnuska-trail.webp",
            "vaov": 52.9, "minPitch": -25.9, "maxPitch": 25.9,
            "northOffset": 172, "map": [944, 588],
            "hotSpots": [
                { "pitch": -0.9, "yaw": 13.3,   "type": "scene", "text": "Outside Zivnuska North", "sceneId": "outside-zivnuska-north", "targetYaw": 0 },
                { "pitch": -3.5, "yaw": -177.4, "type": "scene", "text": "Behind TA Shanty",       "sceneId": "behind-ta-shanty",       "targetYaw": 22 }
            ]
        },

        "inside-zivnuska": {
            "title": "Inside Zivnuska",
            "panorama": "photos/inside-zivnuska.webp",
            "vaov": 51.5, "minPitch": -25.2, "maxPitch": 25.2,
            "northOffset": 148, "map": [944, 782],
            "hotSpots": [
                { "pitch": 2.8, "yaw": -27.8,  "type": "scene", "text": "Outside Zivnuska East",  "sceneId": "outside-zivnuska-east",  "targetYaw": 108 },
                { "pitch": 2.6, "yaw": -177.4, "type": "scene", "text": "Outside Zivnuska North", "sceneId": "outside-zivnuska-north", "targetYaw": -172 }
            ]
        },

        "outside-zivnuska-east": {
            "title": "Outside Zivnuska East",
            "panorama": "photos/outside-zivnuska-east.webp",
            "vaov": 51, "minPitch": -25, "maxPitch": 25,
            "northOffset": -26, "map": [1059, 782],
            "hotSpots": [
                { "pitch": 2,   "yaw": -93.2, "type": "scene", "text": "Inside Zivnuska",        "sceneId": "inside-zivnuska",        "targetYaw": 116 },
                { "pitch": 0.9, "yaw": -25.6, "type": "scene", "text": "Outside Zivnuska North", "sceneId": "outside-zivnuska-north", "targetYaw": 134 }
            ]
        },

        "outside-fritz-west": {
            "title": "Outside Fritz West",
            "panorama": "photos/outside-fritz-west.webp",
            "vaov": 49.9, "minPitch": -24.4, "maxPitch": 24.4,
            "northOffset": 30, "map": [260, 300],
            "hotSpots": [
                { "pitch": 6.5,  "yaw": 58.9,  "type": "scene", "text": "Inside Fritz Hall",   "sceneId": "inside-fritz-hall",   "targetYaw": 47 },
                { "pitch": 2.1,  "yaw": 15.4,  "type": "scene", "text": "Trail by Fritz Hall", "sceneId": "trail-by-fritz-hall", "targetYaw": -154 },
                { "pitch": -0.1, "yaw": 168.2, "type": "scene", "text": "Outside Faculty 2",   "sceneId": "outside-faculty-2",   "targetYaw": 0 },
                { "pitch": 0.1,  "yaw": -96.5, "type": "scene", "text": "Bridge",              "sceneId": "bridge",              "targetYaw": 162 }
            ]
        },

        "easter-egg": {
            "title": "Easter Egg",
            "panorama": "photos/easter-egg.webp",
            "haov": 120, "vaov": 45.9, "minPitch": -22.4, "maxPitch": 22.4, "minYaw": -60, "maxYaw": 60,
            "hidden": true, "snow": true,
            "hotSpots": [
                { "pitch": -14, "yaw": 0, "type": "scene", "text": "Fire Circle", "sceneId": "fire-circle", "targetYaw": 0 }
            ]
        }

    }
});
