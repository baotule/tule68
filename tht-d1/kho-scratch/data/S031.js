makeLesson("S031", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        0,
        50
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
        "Vẽ"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -150,
        -30
      ],
      [
        "set",
        "Dài",
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -150,
        -30
      ],
      [
        "penColor",
        "#157f8c"
      ],
      [
        "width",
        4
      ],
      [
        "set",
        "Chặng 1",
        [
          "distance",
          "Phao"
        ]
      ],
      [
        "down"
      ],
      [
        "goMouse",
        "Phao"
      ],
      [
        "set",
        "Chặng 2",
        [
          "distance",
          "Bến phải"
        ]
      ],
      [
        "goMouse",
        "Bến phải"
      ],
      [
        "up"
      ],
      [
        "set",
        "Dài",
        [
          "round",
          [
            "+",
            [
              "var",
              "Chặng 1"
            ],
            [
              "var",
              "Chặng 2"
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Hai chặng: ",
          [
            "var",
            "Dài"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Dài",
    "Chặng 1",
    "Chặng 2"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        9
      ],
      "kind": "variable",
      "wrong": [
        "go",
        0,
        50
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Dài": 300,
    "Chặng 1": 150,
    "Chặng 2": 150,
    "x": 150,
    "thirdY": -30,
    "penLength": 300
  },
  "hint": "Điểm thấp:Đặt phao dưới hai bến và so độ dài.",
  "positions": [
    [
      -150,
      -30
    ],
    [
      170,
      -125
    ],
    [
      0,
      50
    ],
    [
      -150,
      -30
    ],
    [
      150,
      -30
    ]
  ],
  "upright": true,
  "sizes": [
    22,
    25,
    64,
    100,
    100
  ],
  "layers": [
    5,
    4,
    3,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo Phao tới điểm giữa mới. Giữ bến trái (-150,-30) và bến phải (150,-30). Bấm Cá để thuyền vẽ hai chặng qua chính tâm phao, cộng khoảng cách. Kéo tiếp và đo lại, đường cũ bị xóa.",
    "call": "So độ dài trước và sau đổi luồng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                50
              ],
              [
                0,
                10
              ],
              [
                0,
                -30
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Dài": 300,
          "Chặng 1": 150,
          "Chặng 2": 150,
          "x": 150,
          "thirdY": -30,
          "penLength": 300
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Dài": 340,
          "Chặng 1": 170,
          "Chặng 2": 170,
          "x": 150,
          "penLength": 340
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                50
              ],
              [
                -30,
                70
              ],
              [
                -60,
                90
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Dài": 392,
          "Chặng 1": 150,
          "x": 150,
          "thirdX": -60,
          "thirdY": 90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                50
              ],
              [
                30,
                10
              ],
              [
                60,
                -30
              ]
            ],
            "startActor": 2
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Dài": 300,
          "Chặng 1": 210,
          "Chặng 2": 90,
          "penLength": 300
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
