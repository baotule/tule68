makeLesson("S186", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bông",
        3
      ],
      [
        "set",
        "Tâm",
        0
      ],
      [
        "up"
      ],
      [
        "clear"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Bông",
        [
          "+",
          3,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Bông"
              ],
              2
            ],
            4
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "send",
        "Vòng hoa"
      ]
    ],
    [
      0,
      [
        "receive",
        "Vòng hoa"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "set",
        "Góc",
        0
      ],
      [
        "set",
        "Tâm",
        0
      ],
      [
        "width",
        3
      ],
      [
        "repeat",
        [
          "var",
          "Bông"
        ],
        [
          [
            "set",
            "X",
            [
              "×",
              70,
              [
                "math",
                "sin",
                [
                  "var",
                  "Góc"
                ]
              ]
            ]
          ],
          [
            "set",
            "Y",
            [
              "×",
              70,
              [
                "math",
                "cos",
                [
                  "var",
                  "Góc"
                ]
              ]
            ]
          ],
          [
            "go",
            [
              "var",
              "X"
            ],
            [
              "var",
              "Y"
            ]
          ],
          [
            "dir",
            90
          ],
          [
            "down"
          ],
          [
            "repeat",
            4,
            [
              [
                "repeat",
                2,
                [
                  [
                    "move",
                    14
                  ],
                  [
                    "turn",
                    60
                  ],
                  [
                    "move",
                    14
                  ],
                  [
                    "turn",
                    120
                  ]
                ]
              ],
              [
                "turn",
                90
              ]
            ]
          ],
          [
            "up"
          ],
          [
            "add",
            "Tâm",
            1
          ],
          [
            "add",
            "Góc",
            [
              "/",
              360,
              [
                "var",
                "Bông"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Xong"
      ]
    ],
    [
      1,
      [
        "receive",
        "Xong"
      ],
      [
        "say",
        [
          "join",
          "Bông: ",
          [
            "var",
            "Tâm"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Bông",
    "Góc",
    "Tâm",
    "X",
    "Y"
  ],
  "lists": {},
  "hiddenVars": [
    "Góc",
    "X",
    "Y"
  ],
  "bugs": [
    {
      "path": [
        3,
        7,
        2,
        8
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Góc",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bông": 3,
    "Tâm": 3,
    "lines": 48,
    "penLength": 672,
    "x": -60.62178,
    "y": -35,
    "say": "Bông: 3"
  },
  "hint": "Vòng rộng:Thay bán kính 70 bằng 85.",
  "positions": [
    [
      0,
      0
    ],
    [
      -165,
      -110
    ],
    [
      130,
      90
    ],
    [
      165,
      -110
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    28,
    25,
    58
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số chọn 3,4,5 hoặc 6 bông. Bấm Hoa vẽ vòng hoa: tính góc mỗi tâm, đặt tâm trên đường tròn bán kính 70, vẽ 4 cánh hình thoi cạnh 14, góc 60°/120° quanh mỗi tâm; nhấc bút trước khi dời tâm. Bướm báo số bông. Cờ xanh xóa.",
    "call": "Vành hoa khép không chồng tâm",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Bông": 3,
          "Tâm": 3,
          "lines": 48,
          "penLength": 672,
          "x": -60.62178,
          "y": -35,
          "say": "Bông: 3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Bông": 4,
          "Tâm": 4,
          "lines": 64,
          "penLength": 896,
          "x": -70,
          "y": 0,
          "say": "Bông: 4"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "delay": 4.5
          }
        ],
        "expect": {
          "Bông": 6,
          "Tâm": 6,
          "lines": 96,
          "penLength": 1344,
          "x": -60.62178,
          "y": 35,
          "say": "Bông: 6"
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
