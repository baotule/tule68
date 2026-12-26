makeLesson("S114", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -105,
        -60
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        0,
        0
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        105,
        60
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Mức",
        [
          "+",
          2,
          [
            "/",
            [
              "height"
            ],
            60
          ]
        ]
      ],
      [
        "send",
        "Đọc"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đọc"
      ],
      [
        "say",
        [
          "var",
          "Mức"
        ]
      ]
    ]
  ],
  "vars": [
    "Mức"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "/",
        [
          "height"
        ],
        30
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mức": 1,
    "say": "1",
    "leafCount": 3
  },
  "hint": "Độ cao khác:Đổi khoảng cách lá thành 50 và mẫu số 50.",
  "positions": [
    [
      145,
      -110
    ],
    [
      155,
      120
    ],
    [
      -105,
      -60
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    25,
    76
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba lá nằm ở độ cao -60, 0 và 60. Bấm một lá; Ếch đọc mức cao 1, 2 hoặc 3 tính từ vị trí lá. Không cần loa; không bấm Ếch để đổi mức.",
    "call": "Ếch hát đúng nốt của lá",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -105,
              -60
            ],
            "name": "Lá sen"
          }
        ],
        "expect": {
          "Mức": 1,
          "say": "1",
          "leafCount": 3
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              0
            ],
            "name": "Lá sen"
          }
        ],
        "expect": {
          "Mức": 2,
          "say": "2",
          "leafCount": 3
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              105,
              60
            ],
            "name": "Lá sen"
          },
          {
            "point": [
              0,
              0
            ],
            "name": "Lá sen"
          }
        ],
        "expect": {
          "Mức": 2,
          "say": "2",
          "leafCount": 3
        }
      }
    ]
  }
});
