makeLesson("S044", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Chọn",
        0
      ],
      [
        "set",
        "Xoay",
        0
      ],
      [
        "say",
        "Kéo đỉnh"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -90,
        55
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
                  "=",
                  [
                    "var",
                    "Chọn"
                  ],
                  0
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
                      25
                    ],
                    [
                      [
                        "set",
                        "Chọn",
                        1
                      ]
                    ]
                  ]
                ]
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Chọn"
                  ],
                  1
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
              ]
            ],
            [
              [
                "set",
                "Chọn",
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
        "Soi"
      ],
      [
        "set",
        "X1",
        [
          "pos"
        ]
      ],
      [
        "set",
        "Y1",
        [
          "height"
        ]
      ],
      [
        "go",
        [
          "-",
          0,
          [
            "var",
            "X1"
          ]
        ],
        [
          "-",
          0,
          [
            "var",
            "Y1"
          ]
        ]
      ],
      [
        "add",
        "Xoay",
        1
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        65,
        -30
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
                  "=",
                  [
                    "var",
                    "Chọn"
                  ],
                  0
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
                      25
                    ],
                    [
                      [
                        "set",
                        "Chọn",
                        2
                      ]
                    ]
                  ]
                ]
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Chọn"
                  ],
                  2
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
              ]
            ],
            [
              [
                "set",
                "Chọn",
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
        "Soi"
      ],
      [
        "set",
        "X2",
        [
          "pos"
        ]
      ],
      [
        "set",
        "Y2",
        [
          "height"
        ]
      ],
      [
        "go",
        [
          "-",
          0,
          [
            "var",
            "X2"
          ]
        ],
        [
          "-",
          0,
          [
            "var",
            "Y2"
          ]
        ]
      ],
      [
        "add",
        "Xoay",
        1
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
        100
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
                  "=",
                  [
                    "var",
                    "Chọn"
                  ],
                  0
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
                      25
                    ],
                    [
                      [
                        "set",
                        "Chọn",
                        3
                      ]
                    ]
                  ]
                ]
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Chọn"
                  ],
                  3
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
              ]
            ],
            [
              [
                "set",
                "Chọn",
                0
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Soi"
      ],
      [
        "set",
        "X3",
        [
          "pos"
        ]
      ],
      [
        "set",
        "Y3",
        [
          "height"
        ]
      ],
      [
        "go",
        [
          "-",
          0,
          [
            "var",
            "X3"
          ]
        ],
        [
          "-",
          0,
          [
            "var",
            "Y3"
          ]
        ]
      ],
      [
        "add",
        "Xoay",
        1
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Xoay",
        0
      ],
      [
        "send",
        "Soi"
      ],
      [
        "send",
        "Vẽ"
      ],
      [
        "say",
        [
          "join",
          "Đã xoay ",
          [
            "var",
            "Xoay"
          ]
        ]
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
        "set",
        "Dấu",
        1
      ],
      [
        "repeat",
        2,
        [
          [
            "up"
          ],
          [
            "go",
            [
              "×",
              [
                "var",
                "Dấu"
              ],
              [
                "var",
                "X1"
              ]
            ],
            [
              "×",
              [
                "var",
                "Dấu"
              ],
              [
                "var",
                "Y1"
              ]
            ]
          ],
          [
            "down"
          ],
          [
            "go",
            [
              "×",
              [
                "var",
                "Dấu"
              ],
              [
                "var",
                "X2"
              ]
            ],
            [
              "×",
              [
                "var",
                "Dấu"
              ],
              [
                "var",
                "Y2"
              ]
            ]
          ],
          [
            "go",
            [
              "×",
              [
                "var",
                "Dấu"
              ],
              [
                "var",
                "X3"
              ]
            ],
            [
              "×",
              [
                "var",
                "Dấu"
              ],
              [
                "var",
                "Y3"
              ]
            ]
          ],
          [
            "go",
            [
              "×",
              [
                "var",
                "Dấu"
              ],
              [
                "var",
                "X1"
              ]
            ],
            [
              "×",
              [
                "var",
                "Dấu"
              ],
              [
                "var",
                "Y1"
              ]
            ]
          ],
          [
            "up"
          ],
          [
            "set",
            "Dấu",
            [
              "-",
              0,
              [
                "var",
                "Dấu"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chọn",
    "Xoay",
    "X1",
    "Y1",
    "X2",
    "Y2",
    "X3",
    "Y3",
    "Dấu"
  ],
  "lists": {},
  "hiddenVars": [
    "Chọn",
    "X1",
    "Y1",
    "X2",
    "Y2",
    "X3",
    "Y3",
    "Dấu"
  ],
  "bugs": [
    {
      "path": [
        4,
        4,
        1
      ],
      "kind": "variable",
      "wrong": [
        "+",
        0,
        [
          "var",
          "X2"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Xoay": 3,
    "X1": -40,
    "Y1": 20,
    "X2": 70,
    "Y2": -10,
    "X3": 20,
    "Y3": 50,
    "x": 40,
    "y": -20,
    "other": -70,
    "otherY": 10,
    "thirdX": -20,
    "thirdY": -50,
    "say": "Đã xoay 3"
  },
  "hint": "Sai dấu đỉnh 2:Đổi phép lấy số đối x2 thành giữ nguyên.",
  "positions": [
    [
      -90,
      55
    ],
    [
      65,
      -30
    ],
    [
      0,
      100
    ],
    [
      -140,
      -80
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    24,
    24,
    26,
    70
  ],
  "layers": [
    4,
    3,
    2,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo từng đỉnh Chim sẻ, Bướm và Thẻ số theo chuột, thả ở vị trí mới. Bấm Đồng hồ để giữ ba tọa độ và lấy ảnh đối diện qua tâm (0,0). Nét bút giữ hình ban đầu và hình sau xoay nửa vòng. Ba đỉnh đã được xoay; quan sát chúng có nằm trên hình ảnh đối xứng hay không.",
    "call": "Hai hình trùng khi xoay nửa vòng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -90,
                55
              ],
              [
                -60,
                35
              ],
              [
                -40,
                20
              ]
            ]
          },
          {
            "drag": [
              [
                65,
                -30
              ],
              [
                68,
                -25
              ],
              [
                70,
                -10
              ]
            ]
          },
          {
            "drag": [
              [
                0,
                100
              ],
              [
                10,
                80
              ],
              [
                20,
                50
              ]
            ]
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Xoay": 3,
          "X1": -40,
          "Y1": 20,
          "X2": 70,
          "Y2": -10,
          "X3": 20,
          "Y3": 50,
          "x": 40,
          "y": -20,
          "other": -70,
          "otherY": 10,
          "thirdX": -20,
          "thirdY": -50,
          "say": "Đã xoay 3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -90,
                55
              ],
              [
                -80,
                60
              ],
              [
                -60,
                80
              ]
            ]
          },
          {
            "drag": [
              [
                65,
                -30
              ],
              [
                70,
                -50
              ],
              [
                90,
                -60
              ]
            ]
          },
          {
            "drag": [
              [
                0,
                100
              ],
              [
                0,
                80
              ],
              [
                0,
                35
              ]
            ]
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Xoay": 3,
          "X1": -60,
          "Y1": 80,
          "X2": 90,
          "Y2": -60,
          "X3": 0,
          "Y3": 35,
          "x": 60,
          "y": -80,
          "other": -90,
          "otherY": 60,
          "thirdX": 0,
          "thirdY": -35,
          "say": "Đã xoay 3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          }
        ],
        "expect": {
          "Xoay": 3,
          "X1": -90,
          "Y1": 55,
          "X2": 65,
          "Y2": -30,
          "X3": 0,
          "Y3": 100,
          "x": 90,
          "y": -55,
          "other": -65,
          "otherY": 30,
          "thirdX": 0,
          "thirdY": -100,
          "say": "Đã xoay 3"
        }
      }
    ]
  },
  "printCompact": true,
  "pen": true
});
