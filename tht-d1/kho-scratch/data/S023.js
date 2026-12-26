makeLesson("S023", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Trôi",
        0
      ],
      [
        "go",
        0,
        -135
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -145,
        -65
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        0,
        -5
      ]
    ],
    [
      1,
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
            "x",
            [
              "mx"
            ]
          ]
        ]
      ],
      [
        "set",
        "Trôi",
        [
          "/",
          [
            "pos"
          ],
          10
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "go",
        -145,
        -65
      ],
      [
        "repeat",
        4,
        [
          [
            "dx",
            [
              "+",
              30,
              [
                "var",
                "Trôi"
              ]
            ]
          ],
          [
            "wait",
            0.2
          ]
        ]
      ],
      [
        "send",
        "Dạt"
      ]
    ],
    [
      2,
      [
        "receive",
        "Dạt"
      ],
      [
        "x",
        [
          "ofX",
          "x position",
          "Thuyền buồm"
        ]
      ]
    ]
  ],
  "vars": [
    "Trôi"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        3,
        2,
        0,
        1
      ],
      "kind": "variable",
      "wrong": [
        "-",
        30,
        [
          "var",
          "Trôi"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trôi": 10,
    "x": 15,
    "thirdX": 15
  },
  "hint": "Dòng mạnh:Thử chia x cho 5 và so các điểm dạt.",
  "positions": [
    [
      -145,
      -65
    ],
    [
      0,
      -135
    ],
    [
      0,
      -5
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    21,
    38
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Cá theo hàng ngang từ x=-100 tới 100 để chỉnh dòng nước. Độ trôi bằng x Cá chia 10. Bấm thuyền: từ bờ trái, chèo 4 nhịp, mỗi nhịp 30 cộng Trôi; Phao ở phía trên đánh dấu cột x thuyền dạt tới.",
    "call": "Phao đánh dấu nơi dạt vào",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -135
              ],
              [
                50,
                -135
              ],
              [
                100,
                -135
              ]
            ],
            "startActor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 1.3
          }
        ],
        "expect": {
          "Trôi": 10,
          "x": 15,
          "thirdX": 15
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                -135
              ],
              [
                -50,
                -135
              ],
              [
                -100,
                -135
              ]
            ],
            "startActor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 1.3
          }
        ],
        "expect": {
          "Trôi": -10,
          "x": -65,
          "thirdX": -65
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 1.3
          }
        ],
        "expect": {
          "Trôi": 0,
          "x": -25,
          "thirdX": -25
        }
      }
    ]
  }
});
