makeLesson("S069", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        0,
        0
      ],
      [
        "loop",
        [
          [
            "either",
            [
              "<",
              [
                "distance",
                "_mouse_"
              ],
              60
            ],
            [
              [
                "set",
                "Gần",
                1
              ],
              [
                "size",
                22
              ],
              [
                "send",
                "Khép"
              ]
            ],
            [
              [
                "set",
                "Gần",
                0
              ],
              [
                "size",
                42
              ],
              [
                "send",
                "Nở"
              ]
            ]
          ],
          [
            "wait",
            0.1
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "go",
            [
              "mx"
            ],
            [
              "my"
            ]
          ],
          [
            "wait",
            0.05
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Khép"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "receive",
        "Nở"
      ],
      [
        "wear",
        "Hai"
      ]
    ]
  ],
  "vars": [
    "Gần"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        0,
        3,
        1,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "distance",
          "_mouse_"
        ],
        60
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Gần": 1,
    "size": 22,
    "thirdWear": 1
  },
  "hint": "Vùng nhạy hơn:Thay ngưỡng 60 bằng 80 và so hai vị trí.",
  "positions": [
    [
      0,
      0
    ],
    [
      -140,
      -80
    ],
    [
      125,
      85
    ]
  ],
  "upright": true,
  "sizes": [
    42,
    24,
    65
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
    "guide": "Di chuyển chuột (không cần bấm). Bạn nhỏ đi theo tay; nếu tay cách mầm dưới 60, mầm thu nhỏ, hoa khép. Rời tay ít nhất 60 thì mầm vươn, hoa nở.",
    "call": "Ghi lại dáng cây khi được yên",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "mouse": [
              10,
              5
            ]
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Gần": 1,
          "size": 22,
          "thirdWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "mouse": [
              120,
              0
            ]
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Gần": 0,
          "size": 42,
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "mouse": [
              0,
              0
            ]
          },
          {
            "delay": 0.3
          },
          {
            "mouse": [
              100,
              0
            ]
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Gần": 0,
          "size": 42,
          "other": 100,
          "thirdWear": 2
        }
      }
    ]
  }
});
