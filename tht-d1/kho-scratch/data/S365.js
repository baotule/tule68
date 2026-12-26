makeLesson("S365", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        0,
        85
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "waitFor",
        [
          "not",
          [
            "pressed"
          ]
        ]
      ],
      [
        "if",
        [
          "<",
          [
            "my"
          ],
          [
            "height"
          ]
        ],
        [
          [
            "glide",
            0.5,
            [
              "mx"
            ],
            [
              "my"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [],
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
        ">",
        [
          "my"
        ],
        [
          "height"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "thirdX": 130,
    "thirdY": -85
  },
  "hint": "Thêm nhánh:Thử thêm điểm trung gian y=40.",
  "positions": [
    [
      -165,
      -5
    ],
    [
      165,
      -85
    ],
    [
      0,
      85
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    27,
    62
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giọt ở nguồn y=85. Giữ kéo giọt tới bên Ếch (nhánh y=-5) hoặc bên Cá (hồ y=-85). Khi thả, giọt chỉ lướt tới điểm đặt nếu y mới thấp hơn y cũ; nhánh cao hơn không nhận. Có thể đi từ Ếch xuống Cá, nhưng không ngược lại. Cờ xanh đưa giọt về nguồn.",
    "call": "Giọt đầu tới hồ mở nguồn tiếp theo",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                85
              ],
              [
                -60,
                40
              ],
              [
                -130,
                -5
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.7
          },
          {
            "drag": [
              [
                -130,
                -5
              ],
              [
                0,
                -40
              ],
              [
                130,
                -85
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "thirdX": 130,
          "thirdY": -85
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                85
              ],
              [
                0,
                100
              ],
              [
                30,
                110
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "thirdX": 0,
          "thirdY": 85
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                85
              ],
              [
                60,
                0
              ],
              [
                130,
                -85
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.7
          },
          {
            "drag": [
              [
                130,
                -85
              ],
              [
                0,
                -45
              ],
              [
                -130,
                -5
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "thirdX": 130,
          "thirdY": -85
        }
      }
    ]
  }
});
