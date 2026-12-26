makeLesson("S063", {
  "scripts": [
    [
      2,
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
            "if",
            [
              "pressed"
            ],
            [
              [
                "if",
                [
                  "<",
                  [
                    "distance",
                    "_mouse_"
                  ],
                  85
                ],
                [
                  [
                    "x",
                    [
                      "mx"
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "say",
        "Thỏ đây!"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "say",
        "Cáo đây!"
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        0,
        3,
        1,
        0,
        2,
        0,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "x",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "thirdX": 65,
    "thirdY": 0,
    "x": -45,
    "other": 45
  },
  "hint": "Hé ít hơn:Thử kéo 40 pixel thay vì 65.",
  "positions": [
    [
      -45,
      -15
    ],
    [
      45,
      -15
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100
  ],
  "layers": [
    1,
    2,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thỏ và Cáo đứng sau rèm. Giữ và kéo Rèm ngang khoảng 60 để hé một phần, kéo xa hơn để nhìn rõ. Kéo ngược lại để che, thử đoán bạn nào hiện trước.",
    "call": "Vén hết rèm và đối chiếu dự đoán",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                0
              ],
              [
                30,
                0
              ],
              [
                65,
                0
              ]
            ]
          }
        ],
        "expect": {
          "thirdX": 65,
          "thirdY": 0,
          "x": -45,
          "other": 45
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                0
              ],
              [
                -50,
                0
              ],
              [
                -100,
                0
              ],
              [
                -150,
                0
              ]
            ]
          }
        ],
        "expect": {
          "thirdX": -150,
          "thirdY": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                0
              ],
              [
                50,
                0
              ],
              [
                100,
                0
              ],
              [
                150,
                0
              ]
            ]
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "thirdX": 150,
          "say": "Thỏ đây!"
        }
      }
    ]
  }
});
