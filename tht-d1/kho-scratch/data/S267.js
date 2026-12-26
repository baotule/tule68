makeLesson("S267", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "show"
      ],
      [
        "go",
        -130,
        60
      ],
      [
        "set",
        "Đất",
        "Khô"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "until",
        [
          "not",
          [
            "pressed"
          ]
        ],
        [
          [
            "goMouse",
            "_mouse_"
          ]
        ]
      ],
      [
        "if",
        [
          "touch",
          "Mầm cây"
        ],
        [
          [
            "set",
            "Đất",
            "Ướt"
          ]
        ]
      ],
      [
        "hide"
      ]
    ]
  ],
  "vars": [
    "Đất"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "touch",
        "Ếch"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đất": "Ướt",
    "thirdVisible": 0
  },
  "hint": "Thử lại:Thêm nút tạo giọt mới.",
  "positions": [
    [
      65,
      -30
    ],
    [
      165,
      -120
    ],
    [
      -130,
      60
    ]
  ],
  "upright": true,
  "sizes": [
    40,
    24,
    100
  ],
  "layers": [
    3,
    2,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Giọt nước từ trái đến gốc Mầm cây, giữ và thả tại rễ. Chạm cây khi thả thì đất ướt, thả nơi khác vẫn khô. Giọt biến mất sau lần tưới; cờ xanh thử lại.",
    "call": "Lá báo tình trạng đất",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -130,
                60
              ],
              [
                -32.5,
                15
              ],
              [
                65,
                -30
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Đất": "Ướt",
          "thirdVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -130,
                60
              ],
              [
                -90,
                10
              ],
              [
                -50,
                -40
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Đất": "Khô",
          "thirdVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -130,
                60
              ],
              [
                10,
                60
              ],
              [
                150,
                60
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Đất": "Khô",
          "thirdVisible": 0
        }
      }
    ]
  }
});
