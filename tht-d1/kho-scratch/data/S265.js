makeLesson("S265", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bước",
        64
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Bước",
        64
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Bước",
        32
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "go",
        -120,
        5
      ],
      [
        "until",
        [
          "<",
          [
            "var",
            "Bước"
          ],
          1
        ],
        [
          [
            "dx",
            [
              "var",
              "Bước"
            ]
          ],
          [
            "set",
            "Bước",
            [
              "/",
              [
                "var",
                "Bước"
              ],
              2
            ]
          ],
          [
            "wait",
            0.16
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Bước"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        3,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Bước",
        [
          "/",
          [
            "var",
            "Bước"
          ],
          4
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bước": 0.5,
    "thirdX": 7
  },
  "hint": "Giảm chậm:Thử nhân 0,75 và so quãng đường.",
  "positions": [
    [
      -175,
      -125
    ],
    [
      175,
      -125
    ],
    [
      -120,
      5
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    26,
    85
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ chọn bước đầu 64, Thỏ chọn 32. Bấm Bóng để lăn từ x=-120. Mỗi lần đi Bước rồi giảm một nửa, dừng khi Bước dưới 1. Chọn lại trước lượt mới.",
    "call": "Bóng dừng khi bước còn dưới một",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Bước": 0.5,
          "thirdX": 7
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Bước": 0.5,
          "thirdX": -57
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "delay": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Bước": 0.5,
          "thirdX": 7
        }
      }
    ]
  }
});
