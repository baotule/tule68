makeLesson("S339", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "N",
        1
      ],
      [
        "set",
        "Cuối",
        0
      ],
      [
        "set",
        "Dài",
        0
      ],
      [
        "set",
        "Kéo",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn số"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -30,
        -110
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
                  40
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
                    [
                      "mx"
                    ],
                    [
                      "my"
                    ]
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
                "pressed"
              ]
            ],
            [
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
                    "if",
                    [
                      ">",
                      [
                        "height"
                      ],
                      30
                    ],
                    [
                      [
                        "send",
                        "Xếp"
                      ]
                    ]
                  ],
                  [
                    "go",
                    -30,
                    -110
                  ],
                  [
                    "set",
                    "Kéo",
                    0
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "N",
        [
          "+",
          [
            "mod",
            [
              "var",
              "N"
            ],
            9
          ],
          1
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Xếp"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "N"
          ],
          [
            "var",
            "Cuối"
          ]
        ],
        [
          [
            "either",
            [
              "<",
              [
                "var",
                "N"
              ],
              [
                "+",
                7,
                [
                  "var",
                  "Dài"
                ]
              ]
            ],
            [
              [
                "either",
                [
                  "<",
                  [
                    "var",
                    "Dài"
                  ],
                  4
                ],
                [
                  [
                    "push",
                    [
                      "var",
                      "N"
                    ],
                    "Dãy"
                  ],
                  [
                    "set",
                    "Cuối",
                    [
                      "var",
                      "N"
                    ]
                  ],
                  [
                    "add",
                    "Dài",
                    1
                  ],
                  [
                    "set",
                    "Báo",
                    "Đã ghép"
                  ]
                ],
                [
                  [
                    "set",
                    "Báo",
                    "Đủ 4 ô"
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Báo",
                "Không đủ ô"
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Không tăng"
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Báo"
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "say",
        [
          "join",
          "Dài ",
          [
            "var",
            "Dài"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "N",
    "Cuối",
    "Dài",
    "Kéo",
    "Báo"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Kéo",
    "Cuối",
    "Báo"
  ],
  "bugs": [
    {
      "path": [
        2,
        2,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "N"
        ],
        10
      ]
    }
  ],
  "count": 1,
  "tests": {
    "N": 7,
    "Dài": 0,
    "Báo": "Không đủ ô",
    "list": ""
  },
  "hint": "Hàng năm ô:Đổi số ô và ngưỡng chừa.",
  "positions": [
    [
      -30,
      -110
    ],
    [
      140,
      -100
    ],
    [
      -5,
      95
    ],
    [
      155,
      95
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    30,
    24,
    24
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ đổi số N từ 1 đến 9. Kéo Thẻ từ khay (-30,-110) lên vùng y>30, thả. Dãy cần 4 số tăng dần trong 1..9. Thẻ hợp lệ phải lớn hơn số cuối và còn đủ số lớn hơn để điền những ô sau. Cáo báo kết quả, Đồng hồ đọc độ dài.",
    "call": "Hiện dãy tăng dài nhất vừa ghép",
    "alt": 4,
    "gestures": [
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
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "drag": [
              [
                -30,
                -110
              ],
              [
                -30,
                -20
              ],
              [
                -30,
                70
              ]
            ]
          }
        ],
        "expect": {
          "N": 7,
          "Dài": 0,
          "Báo": "Không đủ ô",
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -30,
                -110
              ],
              [
                -30,
                0
              ],
              [
                -30,
                70
              ]
            ]
          },
          {
            "actor": 2
          },
          {
            "drag": [
              [
                -30,
                -110
              ],
              [
                -30,
                0
              ],
              [
                -30,
                70
              ]
            ]
          }
        ],
        "expect": {
          "Dài": 2,
          "Cuối": 2,
          "list": "1,2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -30,
                -110
              ],
              [
                -30,
                0
              ],
              [
                -30,
                70
              ]
            ]
          },
          {
            "drag": [
              [
                -30,
                -110
              ],
              [
                -30,
                0
              ],
              [
                -30,
                70
              ]
            ]
          }
        ],
        "expect": {
          "Dài": 1,
          "Cuối": 1,
          "Báo": "Không tăng",
          "list": "1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -30,
                -110
              ],
              [
                -30,
                -60
              ],
              [
                -30,
                -10
              ]
            ]
          }
        ],
        "expect": {
          "Dài": 0,
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -30,
                -110
              ],
              [
                -30,
                0
              ],
              [
                -30,
                70
              ]
            ]
          },
          {
            "actor": 2
          },
          {
            "drag": [
              [
                -30,
                -110
              ],
              [
                -30,
                0
              ],
              [
                -30,
                70
              ]
            ]
          },
          {
            "actor": 2
          },
          {
            "drag": [
              [
                -30,
                -110
              ],
              [
                -30,
                0
              ],
              [
                -30,
                70
              ]
            ]
          },
          {
            "actor": 2
          },
          {
            "drag": [
              [
                -30,
                -110
              ],
              [
                -30,
                0
              ],
              [
                -30,
                70
              ]
            ]
          },
          {
            "actor": 2
          },
          {
            "drag": [
              [
                -30,
                -110
              ],
              [
                -30,
                0
              ],
              [
                -30,
                70
              ]
            ]
          }
        ],
        "expect": {
          "Dài": 4,
          "Cuối": 4,
          "list": "1,2,3,4",
          "Báo": "Đủ 4 ô"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      110,
      135,
      200
    ]
  },
  "printCompact": true
});
