makeLesson("S199", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Phần",
        2
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Điểm",
        0
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "XX"
      ],
      [
        "wipe",
        "YY"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Phần",
            [
              "+",
              2,
              [
                "mod",
                [
                  "-",
                  [
                    "var",
                    "Phần"
                  ],
                  1
                ],
                3
              ]
            ]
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
        "if",
        [
          "và",
          [
            "=",
            [
              "var",
              "Bận"
            ],
            0
          ],
          [
            "<",
            [
              "var",
              "Điểm"
            ],
            3
          ]
        ],
        [
          [
            "set",
            "X",
            [
              "round",
              [
                "mx"
              ]
            ]
          ],
          [
            "set",
            "Y",
            [
              "round",
              [
                "my"
              ]
            ]
          ],
          [
            "push",
            [
              "var",
              "X"
            ],
            "XX"
          ],
          [
            "push",
            [
              "var",
              "Y"
            ],
            "YY"
          ],
          [
            "push",
            [
              "join",
              [
                "join",
                [
                  "var",
                  "X"
                ],
                ":"
              ],
              [
                "var",
                "Y"
              ]
            ],
            "Dãy"
          ],
          [
            "add",
            "Điểm",
            1
          ],
          [
            "together",
            "Vẽ gốc"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ gốc"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "penColor",
        "#397f9a"
      ],
      [
        "width",
        3
      ],
      [
        "go",
        [
          "item",
          1,
          "XX"
        ],
        [
          "item",
          1,
          "YY"
        ]
      ],
      [
        "down"
      ],
      [
        "set",
        "i",
        2
      ],
      [
        "repeat",
        [
          "-",
          [
            "var",
            "Điểm"
          ],
          1
        ],
        [
          [
            "go",
            [
              "item",
              [
                "var",
                "i"
              ],
              "XX"
            ],
            [
              "item",
              [
                "var",
                "i"
              ],
              "YY"
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "up"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "và",
          [
            "=",
            [
              "var",
              "Bận"
            ],
            0
          ],
          [
            ">",
            [
              "var",
              "Điểm"
            ],
            1
          ]
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "send",
            "Quay"
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Quay"
      ],
      [
        "clear"
      ],
      [
        "width",
        3
      ],
      [
        "penColor",
        "#dd9364"
      ],
      [
        "set",
        "j",
        0
      ],
      [
        "repeat",
        [
          "var",
          "Phần"
        ],
        [
          [
            "set",
            "Góc",
            [
              "/",
              [
                "×",
                360,
                [
                  "var",
                  "j"
                ]
              ],
              [
                "var",
                "Phần"
              ]
            ]
          ],
          [
            "up"
          ],
          [
            "set",
            "i",
            1
          ],
          [
            "repeat",
            [
              "var",
              "Điểm"
            ],
            [
              [
                "set",
                "X",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "XX"
                ]
              ],
              [
                "set",
                "Y",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "YY"
                ]
              ],
              [
                "go",
                [
                  "-",
                  [
                    "×",
                    [
                      "var",
                      "X"
                    ],
                    [
                      "math",
                      "cos",
                      [
                        "var",
                        "Góc"
                      ]
                    ]
                  ],
                  [
                    "×",
                    [
                      "var",
                      "Y"
                    ],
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
                  "+",
                  [
                    "×",
                    [
                      "var",
                      "X"
                    ],
                    [
                      "math",
                      "sin",
                      [
                        "var",
                        "Góc"
                      ]
                    ]
                  ],
                  [
                    "×",
                    [
                      "var",
                      "Y"
                    ],
                    [
                      "math",
                      "cos",
                      [
                        "var",
                        "Góc"
                      ]
                    ]
                  ]
                ]
              ],
              [
                "down"
              ],
              [
                "add",
                "i",
                1
              ]
            ]
          ],
          [
            "up"
          ],
          [
            "add",
            "j",
            1
          ]
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "send",
            "Xóa"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Xóa"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "XX"
      ],
      [
        "wipe",
        "YY"
      ],
      [
        "set",
        "Điểm",
        0
      ]
    ]
  ],
  "vars": [
    "Phần",
    "Điểm",
    "i",
    "j",
    "Góc",
    "X",
    "Y",
    "Bận"
  ],
  "lists": {
    "Dãy": [],
    "XX": [],
    "YY": []
  },
  "hiddenVars": [
    "i",
    "j",
    "Góc",
    "X",
    "Y",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        6,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Góc",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Phần": 2,
    "Điểm": 2,
    "list": "40:20,80:20",
    "lines": 2,
    "penLength": 80,
    "x": -80,
    "y": -20
  },
  "hint": "Nét dài:Cho phép 5 điểm và kiểm tổng độ dài.",
  "positions": [
    [
      0,
      0
    ],
    [
      175,
      -125
    ],
    [
      -155,
      -125
    ],
    [
      0,
      0
    ],
    [
      -5,
      -125
    ],
    [
      175,
      100
    ]
  ],
  "upright": true,
  "sizes": [
    9,
    26,
    65,
    100,
    100,
    100
  ],
  "layers": [
    5,
    3,
    3,
    1,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Mốc vàng chọn 2/3/4 phần. Bấm 2 hoặc 3 điểm bất kỳ trong bảng vẽ, tránh tâm; lưu tọa độ từng điểm. Bấm Bạn đồng hành để quay nét gốc quanh tâm theo mỗi góc 360/Phần, dùng cùng danh sách điểm, vẽ các bản sao khác góc. Nút Xóa bỏ nét cũ và điểm. Đổi Phần rồi vẽ lại không mất điểm.",
    "call": "Tranh tròn lặp đúng số phần đã chọn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              40,
              20
            ],
            "name": "Bảng nét"
          },
          {
            "point": [
              80,
              20
            ],
            "name": "Bảng nét"
          },
          {
            "actor": 1
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Phần": 2,
          "Điểm": 2,
          "list": "40:20,80:20",
          "lines": 2,
          "penLength": 80,
          "x": -80,
          "y": -20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "point": [
              30,
              0
            ],
            "name": "Bảng nét"
          },
          {
            "point": [
              60,
              0
            ],
            "name": "Bảng nét"
          },
          {
            "point": [
              60,
              30
            ],
            "name": "Bảng nét"
          },
          {
            "actor": 1
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Phần": 3,
          "Điểm": 3,
          "list": "30:0,60:0,60:30",
          "lines": 6,
          "penLength": 180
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
            "point": [
              20,
              10
            ],
            "name": "Bảng nét"
          },
          {
            "point": [
              50,
              10
            ],
            "name": "Bảng nét"
          },
          {
            "actor": 1
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Phần": 4,
          "Điểm": 2,
          "lines": 4,
          "penLength": 120
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              40,
              20
            ],
            "name": "Bảng nét"
          },
          {
            "point": [
              80,
              20
            ],
            "name": "Bảng nét"
          },
          {
            "actor": 1
          },
          {
            "delay": 0.3
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Điểm": 0,
          "list": "",
          "lines": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      140,
      98
    ]
  },
  "varPositions": {
    "Phần": [
      155,
      6
    ],
    "Điểm": [
      155,
      34
    ]
  },
  "printCompact": true,
  "pen": true
});
