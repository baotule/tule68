makeLesson("S434", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Ô",
        1
      ],
      [
        "set",
        "A",
        0
      ],
      [
        "set",
        "B",
        0
      ],
      [
        "set",
        "CaoA",
        0
      ],
      [
        "set",
        "CaoB",
        0
      ],
      [
        "set",
        "Chênh",
        0
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Ô",
        [
          "-",
          3,
          [
            "var",
            "Ô"
          ]
        ]
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -10,
        130
      ],
      [
        "loop",
        [
          [
            "waitFor",
            [
              "pressed"
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "distance",
                "_mouse_"
              ],
              28
            ],
            [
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
                    [
                      "mx"
                    ],
                    [
                      "my"
                    ]
                  ]
                ]
              ],
              [
                "either",
                [
                  "<",
                  [
                    "height"
                  ],
                  0
                ],
                [
                  [
                    "set",
                    "Kéo",
                    3
                  ]
                ],
                [
                  [
                    "set",
                    "Kéo",
                    5
                  ]
                ]
              ],
              [
                "either",
                [
                  "<",
                  [
                    "pos"
                  ],
                  0
                ],
                [
                  [
                    "set",
                    "A",
                    [
                      "var",
                      "Kéo"
                    ]
                  ]
                ],
                [
                  [
                    "set",
                    "B",
                    [
                      "var",
                      "Kéo"
                    ]
                  ]
                ]
              ],
              [
                "go",
                -10,
                130
              ],
              [
                "send",
                "Vẽ"
              ]
            ]
          ],
          [
            "waitFor",
            [
              "not",
              [
                "pressed"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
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
        "width",
        4
      ],
      [
        "go",
        -85,
        -65
      ],
      [
        "down"
      ],
      [
        "go",
        85,
        -65
      ],
      [
        "up"
      ],
      [
        "width",
        25
      ],
      [
        "set",
        "CaoA",
        [
          "×",
          [
            "var",
            "A"
          ],
          [
            "var",
            "Ô"
          ]
        ]
      ],
      [
        "set",
        "CaoB",
        [
          "×",
          [
            "var",
            "B"
          ],
          [
            "var",
            "Ô"
          ]
        ]
      ],
      [
        "go",
        -55,
        -65
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "A"
          ],
          0
        ],
        [
          [
            "down"
          ],
          [
            "dy",
            [
              "×",
              [
                "var",
                "A"
              ],
              22
            ]
          ],
          [
            "up"
          ]
        ]
      ],
      [
        "go",
        55,
        -65
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "B"
          ],
          0
        ],
        [
          [
            "down"
          ],
          [
            "dy",
            [
              "×",
              [
                "var",
                "B"
              ],
              22
            ]
          ],
          [
            "up"
          ]
        ]
      ],
      [
        "go",
        0,
        -110
      ],
      [
        "set",
        "Chênh",
        [
          "math",
          "abs",
          [
            "-",
            [
              "var",
              "CaoA"
            ],
            [
              "var",
              "CaoB"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Ô",
    "A",
    "B",
    "CaoA",
    "CaoB",
    "Chênh",
    "Kéo"
  ],
  "lists": {},
  "hiddenVars": [
    "Kéo"
  ],
  "bugs": [
    {
      "path": [
        3,
        17
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Chênh",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ô": 1,
    "A": 3,
    "B": 5,
    "CaoA": 3,
    "CaoB": 5,
    "Chênh": 2,
    "lines": 3
  },
  "hint": "Bỏ tính chênh:Đổi phép hiệu tuyệt đối thành 0.",
  "positions": [
    [
      160,
      -100
    ],
    [
      0,
      -110
    ],
    [
      -10,
      130
    ],
    [
      164,
      86
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    23,
    26
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ để chọn mỗi ô 1 hay 2 bạn. Kéo Thẻ số từ trên xuống vùng trái (cột A) hoặc phải (cột B); thả ở y dưới 0 chọn 3 ô, y từ 0 trở lên chọn 5 ô. Hai cột cùng gốc y=-65; Bút vẽ dựng lại và ghi chênh số bạn. Kéo lại để đổi dữ liệu.",
    "call": "Nhìn thấy độ chênh giữa hai cột",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -10,
                130
              ],
              [
                -60,
                30
              ],
              [
                -65,
                -25
              ]
            ]
          },
          {
            "drag": [
              [
                -10,
                130
              ],
              [
                60,
                60
              ],
              [
                65,
                25
              ]
            ]
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Ô": 1,
          "A": 3,
          "B": 5,
          "CaoA": 3,
          "CaoB": 5,
          "Chênh": 2,
          "lines": 3
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "drag": [
              [
                -10,
                130
              ],
              [
                -65,
                60
              ],
              [
                -65,
                25
              ]
            ]
          },
          {
            "drag": [
              [
                -10,
                130
              ],
              [
                65,
                20
              ],
              [
                65,
                -25
              ]
            ]
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Ô": 2,
          "A": 5,
          "B": 3,
          "CaoA": 10,
          "CaoB": 6,
          "Chênh": 4,
          "lines": 3
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -10,
                130
              ],
              [
                -65,
                30
              ],
              [
                -65,
                -25
              ]
            ]
          },
          {
            "drag": [
              [
                -10,
                130
              ],
              [
                65,
                30
              ],
              [
                65,
                -25
              ]
            ]
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "A": 3,
          "B": 3,
          "Chênh": 0,
          "lines": 3
        }
      }
    ]
  },
  "dense": true,
  "printCompact": true,
  "pen": true
});
