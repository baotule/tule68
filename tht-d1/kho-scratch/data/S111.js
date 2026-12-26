makeLesson("S111", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Mốc",
        8
      ],
      [
        "say",
        "Lớp chưa vào"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Giờ",
        0
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "add",
        "Giờ",
        1
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Giờ"
          ],
          [
            "var",
            "Mốc"
          ]
        ],
        [
          [
            "note",
            72,
            0.25
          ],
          [
            "say",
            "Một hồi"
          ],
          [
            "set",
            "Mốc",
            0
          ]
        ],
        [
          [
            "say",
            "Chưa tới"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mốc",
    "Giờ"
  ],
  "lists": {},
  "hiddenVars": [
    "Mốc"
  ],
  "bugs": [
    {
      "path": [
        0,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Mốc",
        9
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 8,
    "Mốc": 0,
    "notes": 1,
    "say": "Một hồi"
  },
  "hint": "Dời kim khỏi mốc:Đổi mốc giờ từ 8 thành 9.",
  "positions": [
    [
      -70,
      30
    ],
    [
      40,
      50
    ],
    [
      140,
      -20
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    60
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ tám lần để kim tới giờ 8, rồi bấm Chuông. Bấm bảy lần hoặc chưa bấm thì chuông chưa tới. Đúng giờ thì chỉ một hồi, mốc khóa lại.",
    "call": "Cả lớp nghe đúng một hồi",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Giờ": 8,
          "Mốc": 0,
          "notes": 1,
          "say": "Một hồi"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Giờ": 0,
          "Mốc": 8,
          "notes": 0,
          "say": "Chưa tới"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Giờ": 7,
          "Mốc": 8,
          "notes": 0,
          "say": "Chưa tới"
        }
      }
    ]
  },
  "music": true
});
