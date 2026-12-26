makeLesson("S276", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Đếm",
        0
      ],
      [
        "set",
        "Trước",
        -120
      ],
      [
        "set",
        "Kéo",
        0
      ],
      [
        "go",
        -120,
        -65
      ],
      [
        "loop",
        [
          [
            "either",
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
                  50
                ],
                [
                  [
                    "set",
                    "Kéo",
                    1
                  ]
                ]
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Kéo"
                  ],
                  1
                ],
                [
                  [
                    "x",
                    [
                      "mx"
                    ]
                  ],
                  [
                    "if",
                    [
                      "<",
                      [
                        "var",
                        "Trước"
                      ],
                      0
                    ],
                    [
                      [
                        "if",
                        [
                          "not",
                          [
                            "<",
                            [
                              "pos"
                            ],
                            0
                          ]
                        ],
                        [
                          [
                            "add",
                            "Đếm",
                            1
                          ],
                          [
                            "send",
                            "Báo"
                          ]
                        ]
                      ]
                    ]
                  ],
                  [
                    "set",
                    "Trước",
                    [
                      "pos"
                    ]
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Kéo",
                0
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
        "Báo"
      ],
      [
        "say",
        [
          "join",
          "Qua ",
          [
            "var",
            "Đếm"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Đếm",
    "Trước",
    "Kéo"
  ],
  "lists": {},
  "hiddenVars": [
    "Trước",
    "Kéo"
  ],
  "bugs": [
    {
      "path": [
        0,
        6,
        1,
        0,
        2,
        1,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "var",
          "Trước"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đếm": 1,
    "x": 90
  },
  "hint": "Vạch ở x=30:Đổi cả hai phép so sánh.",
  "positions": [
    [
      -120,
      -65
    ],
    [
      150,
      95
    ],
    [
      0,
      -65
    ]
  ],
  "upright": true,
  "sizes": [
    35,
    30,
    70
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ kéo xe qua vạch x=0. Chỉ đếm khi tâm xe từ x âm sang x không âm, đi lùi không đếm; giữ bên phải không cộng thêm. Rô-bốt đọc số lượt.",
    "call": "Bộ đếm bỏ qua lượt đi lùi",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -65
              ],
              [
                -60,
                -65
              ],
              [
                20,
                -65
              ],
              [
                90,
                -65
              ]
            ]
          }
        ],
        "expect": {
          "Đếm": 1,
          "x": 90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -65
              ],
              [
                -80,
                -65
              ],
              [
                -40,
                -65
              ]
            ]
          }
        ],
        "expect": {
          "Đếm": 0,
          "x": -40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -65
              ],
              [
                -60,
                -65
              ],
              [
                40,
                -65
              ],
              [
                -40,
                -65
              ],
              [
                55,
                -65
              ]
            ]
          }
        ],
        "expect": {
          "Đếm": 2,
          "x": 55
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -120,
                -65
              ],
              [
                10,
                -65
              ],
              [
                100,
                -65
              ],
              [
                -90,
                -65
              ]
            ]
          }
        ],
        "expect": {
          "Đếm": 1,
          "x": -90
        }
      }
    ]
  },
  "printCompact": true
});
