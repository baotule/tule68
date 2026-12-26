makeLesson("S320", {
  "scripts": [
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
            "size",
            [
              "math",
              "abs",
              [
                "mx"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "either",
        [
          "<",
          [
            "math",
            "abs",
            [
              "-",
              [
                "ofX",
                "size",
                "Miệng giỏ"
              ],
              89.5
            ]
          ],
          30
        ],
        [
          [
            "say",
            "Vừa một quả"
          ]
        ],
        [
          [
            "say",
            "Chưa vừa"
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
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "math",
          "abs",
          [
            "-",
            [
              "ofX",
              "size",
              "Miệng giỏ"
            ],
            89.5
          ]
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "thirdSize": 90,
    "say": "Vừa một quả"
  },
  "hint": "Quả to:Thử quả rộng 70.",
  "positions": [
    [
      -130,
      -110
    ],
    [
      160,
      -110
    ],
    [
      0,
      30
    ],
    [
      135,
      70
    ]
  ],
  "upright": true,
  "sizes": [
    33,
    26,
    80,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo miệng giỏ (hình ngang ở giữa); độ rộng theo |x chuột|. Quả mẫu rộng 60. Bạn nhỏ kiểm tra rồi báo vừa hoặc chưa: 60 đến 119 vừa một quả, dưới 60 quá hẹp, từ 120 lọt hai quả. Kéo lại để thử cỡ khác.",
    "call": "Hiện dấu vừa khít trên quai",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                30
              ],
              [
                45,
                30
              ],
              [
                90,
                30
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "thirdSize": 90,
          "say": "Vừa một quả"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                30
              ],
              [
                20,
                30
              ],
              [
                40,
                30
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "thirdSize": 40,
          "say": "Chưa vừa"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                30
              ],
              [
                70,
                30
              ],
              [
                140,
                30
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "thirdSize": 140,
          "say": "Chưa vừa"
        }
      }
    ]
  }
});
