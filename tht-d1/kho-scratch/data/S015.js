makeLesson("S015", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -135,
        -75
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        10,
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
            "goMouse",
            "_mouse_"
          ]
        ]
      ],
      [
        "send",
        "Cập"
      ]
    ],
    [
      0,
      [
        "receive",
        "Cập"
      ],
      [
        "x",
        [
          "ofX",
          "x position",
          "Phao"
        ]
      ],
      [
        "glideTo",
        0.4,
        "Phao"
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        3
      ],
      "kind": "variable",
      "wrong": [
        "glide",
        0.4,
        [
          "ofX",
          "x position",
          "Phao"
        ],
        -75
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 90,
    "y": 65,
    "thirdX": 90,
    "thirdY": 65
  },
  "hint": "Đổi tốc độ:Tăng lướt dọc lên 0,8 giây.",
  "positions": [
    [
      -135,
      -75
    ],
    [
      150,
      105
    ],
    [
      10,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    29,
    25,
    85
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ và kéo Phao đến chỗ mới. Thả chuột, Thuyền đi ngang đến cùng cột rồi lướt dọc đến phao. Không kéo cá. Cờ xanh thử lại.",
    "call": "Thuyền cập đúng hàng và cột với phao",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                10,
                0
              ],
              [
                35,
                20
              ],
              [
                60,
                40
              ],
              [
                90,
                65
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "x": 90,
          "y": 65,
          "thirdX": 90,
          "thirdY": 65
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                10,
                0
              ],
              [
                -20,
                -10
              ],
              [
                -65,
                -35
              ],
              [
                -100,
                -60
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "x": -100,
          "y": -60,
          "thirdX": -100,
          "thirdY": -60
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                10,
                0
              ],
              [
                10,
                30
              ],
              [
                10,
                70
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "x": 10,
          "y": 70,
          "thirdX": 10,
          "thirdY": 70
        }
      }
    ]
  },
  "layers": [
    3,
    2,
    1
  ]
});
