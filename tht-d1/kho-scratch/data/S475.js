makeLesson("S475", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        0,
        -80
      ],
      [
        "set",
        "Mực",
        -80
      ],
      [
        "set",
        "Trên",
        0
      ],
      [
        "set",
        "Đợt",
        0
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
            "go",
            0,
            [
              "my"
            ]
          ]
        ]
      ],
      [
        "set",
        "Mực",
        [
          "height"
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Mực"
          ],
          0
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Trên"
              ],
              0
            ],
            [
              [
                "add",
                "Đợt",
                1
              ],
              [
                "set",
                "Trên",
                1
              ],
              [
                "send",
                "Báo"
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "Trên",
            0
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "join",
          "Đợt ",
          [
            "var",
            "Đợt"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mực",
    "Trên",
    "Đợt"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        4,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Trên"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mực": 50,
    "Trên": 1,
    "Đợt": 1,
    "thirdY": 50,
    "say": "Đợt 1"
  },
  "hint": "Thử ngưỡng khác:Đưa vạch và điều kiện tới y=40.",
  "positions": [
    [
      -145,
      -105
    ],
    [
      150,
      -105
    ],
    [
      0,
      -80
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    28,
    75,
    95
  ],
  "layers": [
    3,
    4,
    5,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo giọt thẳng đứng qua vạch y=0. Khi thả tính Mực=y. Chỉ đếm một đợt khi lần trước ở y≤0 và lần này y>0; kéo tiếp phía trên không đếm, phải trở về vạch hoặc dưới rồi mới được đếm đợt mới. Cờ xanh bắt đầu dưới vạch.",
    "call": "Đếm số đợt nước dâng qua vạch",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -80
              ],
              [
                0,
                -20
              ],
              [
                0,
                50
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Mực": 50,
          "Trên": 1,
          "Đợt": 1,
          "thirdY": 50,
          "say": "Đợt 1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -80
              ],
              [
                0,
                30
              ]
            ],
            "startActor": 2
          },
          {
            "drag": [
              [
                0,
                30
              ],
              [
                0,
                90
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Mực": 90,
          "Trên": 1,
          "Đợt": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -80
              ],
              [
                0,
                50
              ]
            ],
            "startActor": 2
          },
          {
            "drag": [
              [
                0,
                50
              ],
              [
                0,
                0
              ]
            ],
            "startActor": 2
          },
          {
            "drag": [
              [
                0,
                0
              ],
              [
                0,
                75
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Mực": 75,
          "Trên": 1,
          "Đợt": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -80
              ],
              [
                0,
                -25
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Mực": -25,
          "Trên": 0,
          "Đợt": 0
        }
      }
    ]
  }
});
