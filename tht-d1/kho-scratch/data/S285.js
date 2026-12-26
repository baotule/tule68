makeLesson("S285", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mực",
        0
      ],
      [
        "set",
        "Bơm",
        0
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Kéo",
        0
      ],
      [
        "wear",
        "Một"
      ],
      [
        "say",
        "Bơm tắt"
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
        0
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
                  45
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
                    "go",
                    0,
                    [
                      "my"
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
                    "if",
                    [
                      "<",
                      [
                        "var",
                        "Mực"
                      ],
                      -50
                    ],
                    [
                      [
                        "if",
                        [
                          "=",
                          [
                            "var",
                            "Bơm"
                          ],
                          0
                        ],
                        [
                          [
                            "set",
                            "Bơm",
                            1
                          ],
                          [
                            "add",
                            "Lượt",
                            1
                          ],
                          [
                            "send",
                            "Bật"
                          ]
                        ]
                      ]
                    ]
                  ],
                  [
                    "if",
                    [
                      "not",
                      [
                        "<",
                        [
                          "var",
                          "Mực"
                        ],
                        50
                      ]
                    ],
                    [
                      [
                        "if",
                        [
                          "=",
                          [
                            "var",
                            "Bơm"
                          ],
                          1
                        ],
                        [
                          [
                            "set",
                            "Bơm",
                            0
                          ],
                          [
                            "send",
                            "Tắt"
                          ]
                        ]
                      ]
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
      0,
      [
        "receive",
        "Bật"
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "say",
        "Bơm bật"
      ]
    ],
    [
      0,
      [
        "receive",
        "Tắt"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "say",
        "Bơm tắt"
      ]
    ],
    [
      1,
      [
        "receive",
        "Bật"
      ],
      [
        "say",
        [
          "join",
          "Lượt bật ",
          [
            "var",
            "Lượt"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Tắt"
      ],
      [
        "say",
        "Đã đủ nước"
      ]
    ]
  ],
  "vars": [
    "Mực",
    "Bơm",
    "Lượt",
    "Kéo"
  ],
  "lists": {},
  "hiddenVars": [
    "Kéo"
  ],
  "bugs": [
    {
      "path": [
        1,
        3,
        1,
        0,
        2,
        1,
        2,
        3,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Mực"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mực": 25,
    "Bơm": 1,
    "Lượt": 1,
    "wear": 2
  },
  "hint": "Hai ngưỡng khác:Thử -60 và 60.",
  "positions": [
    [
      -155,
      -65
    ],
    [
      155,
      80
    ],
    [
      0,
      0
    ],
    [
      0,
      0
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    30,
    80,
    160,
    100
  ],
  "layers": [
    3,
    3,
    4,
    1,
    5
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo giọt nước theo chiều dọc bình. Dưới -50 mở bơm, đạt 50 trở lên ngắt; khoảng -50 đến dưới 50 giữ trạng thái trước. Ếch và Cá báo trạng thái cùng số lượt bật.",
    "call": "Bơm giữ nguyên trạng thái giữa hai vạch",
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
                0,
                -30
              ],
              [
                0,
                -80
              ],
              [
                0,
                25
              ]
            ]
          }
        ],
        "expect": {
          "Mực": 25,
          "Bơm": 1,
          "Lượt": 1,
          "wear": 2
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
                0,
                -80
              ],
              [
                0,
                25
              ],
              [
                0,
                65
              ]
            ]
          }
        ],
        "expect": {
          "Mực": 65,
          "Bơm": 0,
          "Lượt": 1,
          "wear": 1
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
                0,
                25
              ],
              [
                0,
                -10
              ]
            ]
          }
        ],
        "expect": {
          "Mực": -10,
          "Bơm": 0,
          "Lượt": 0,
          "wear": 1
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
                0,
                -80
              ],
              [
                0,
                80
              ],
              [
                0,
                -80
              ]
            ]
          }
        ],
        "expect": {
          "Bơm": 1,
          "Lượt": 2,
          "wear": 2
        }
      }
    ]
  },
  "printCompact": true
});
