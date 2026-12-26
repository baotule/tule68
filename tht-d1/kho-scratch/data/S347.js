makeLesson("S347", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      0,
      [
        "receive",
        "Xóa"
      ],
      [
        "set",
        "Trên",
        0
      ],
      [
        "set",
        "Dưới",
        0
      ],
      [
        "send",
        "Đổi"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Dài",
        0
      ],
      [
        "set",
        "Đúng",
        0
      ]
    ],
    [
      2,
      [
        "receive",
        "Đổi"
      ],
      [
        "wear",
        [
          "+",
          [
            "var",
            "Trên"
          ],
          1
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Đổi"
      ],
      [
        "wear",
        [
          "+",
          [
            "var",
            "Dưới"
          ],
          1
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
        "X0",
        [
          "mx"
        ]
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
            "x",
            [
              "+",
              -30,
              [
                "-",
                [
                  "mx"
                ],
                [
                  "var",
                  "X0"
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "pos"
          ],
          9
        ],
        [
          [
            "set",
            "Trên",
            [
              "mod",
              [
                "+",
                [
                  "var",
                  "Trên"
                ],
                1
              ],
              3
            ]
          ]
        ]
      ],
      [
        "x",
        -30
      ],
      [
        "send",
        "Đổi"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "X0",
        [
          "mx"
        ]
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
            "x",
            [
              "+",
              -30,
              [
                "-",
                [
                  "mx"
                ],
                [
                  "var",
                  "X0"
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "pos"
          ],
          9
        ],
        [
          [
            "set",
            "Dưới",
            [
              "mod",
              [
                "+",
                [
                  "var",
                  "Dưới"
                ],
                1
              ],
              3
            ]
          ]
        ]
      ],
      [
        "x",
        -30
      ],
      [
        "send",
        "Đổi"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        6,
        [
          [
            "either",
            [
              "<",
              [
                "var",
                "i"
              ],
              4
            ],
            [
              [
                "set",
                "Vị trí",
                [
                  "item",
                  [
                    "+",
                    1,
                    [
                      "mod",
                      [
                        "+",
                        [
                          "-",
                          [
                            "var",
                            "i"
                          ],
                          1
                        ],
                        [
                          "var",
                          "Trên"
                        ]
                      ],
                      3
                    ]
                  ],
                  "SoA"
                ]
              ]
            ],
            [
              [
                "set",
                "Vị trí",
                [
                  "item",
                  [
                    "+",
                    1,
                    [
                      "mod",
                      [
                        "+",
                        [
                          "-",
                          [
                            "var",
                            "i"
                          ],
                          4
                        ],
                        [
                          "var",
                          "Dưới"
                        ]
                      ],
                      3
                    ]
                  ],
                  "SoB"
                ]
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Vị trí"
              ],
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Dich"
              ]
            ],
            [
              [
                "push",
                1,
                "Dãy"
              ],
              [
                "add",
                "Đúng",
                1
              ]
            ],
            [
              [
                "push",
                0,
                "Dãy"
              ]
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
        "set",
        "Dài",
        0
      ],
      [
        "set",
        "Đầu",
        0
      ],
      [
        "set",
        "Hướng",
        "Hàng"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        2,
        [
          [
            "set",
            "Liền",
            0
          ],
          [
            "repeat",
            3,
            [
              [
                "either",
                [
                  "=",
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "Dãy"
                  ],
                  1
                ],
                [
                  [
                    "add",
                    "Liền",
                    1
                  ],
                  [
                    "if",
                    [
                      ">",
                      [
                        "var",
                        "Liền"
                      ],
                      [
                        "var",
                        "Dài"
                      ]
                    ],
                    [
                      [
                        "set",
                        "Dài",
                        [
                          "var",
                          "Liền"
                        ]
                      ],
                      [
                        "set",
                        "Đầu",
                        [
                          "+",
                          [
                            "-",
                            [
                              "var",
                              "i"
                            ],
                            [
                              "var",
                              "Liền"
                            ]
                          ],
                          1
                        ]
                      ]
                    ]
                  ]
                ],
                [
                  [
                    "set",
                    "Liền",
                    0
                  ]
                ]
              ],
              [
                "add",
                "i",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        3,
        [
          [
            "if",
            [
              "và",
              [
                "=",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Dãy"
                ],
                1
              ],
              [
                "=",
                [
                  "item",
                  [
                    "+",
                    [
                      "var",
                      "i"
                    ],
                    3
                  ],
                  "Dãy"
                ],
                1
              ]
            ],
            [
              [
                "if",
                [
                  "<",
                  [
                    "var",
                    "Dài"
                  ],
                  2
                ],
                [
                  [
                    "set",
                    "Dài",
                    2
                  ],
                  [
                    "set",
                    "Đầu",
                    [
                      "var",
                      "i"
                    ]
                  ],
                  [
                    "set",
                    "Hướng",
                    "Cột"
                  ]
                ]
              ]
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
        "set",
        "i",
        [
          "var",
          "Đầu"
        ]
      ],
      [
        "repeat",
        [
          "var",
          "Dài"
        ],
        [
          [
            "replace",
            [
              "var",
              "i"
            ],
            "Xóa",
            "Dãy"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Hướng"
              ],
              "Cột"
            ],
            [
              [
                "add",
                "i",
                3
              ]
            ],
            [
              [
                "add",
                "i",
                1
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trên",
    "Dưới",
    "Đầu",
    "Dài",
    "Hướng",
    "i",
    "j",
    "Vị trí",
    "Đúng",
    "Liền",
    "Gốc",
    "X0"
  ],
  "lists": {
    "SoA": [
      1,
      1,
      2
    ],
    "SoB": [
      2,
      2,
      1
    ],
    "Dich": [
      1,
      1,
      2,
      2,
      2,
      1
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "j",
    "Vị trí",
    "Liền",
    "Gốc",
    "X0"
  ],
  "bugs": [
    {
      "path": [
        7,
        12,
        2,
        0,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Dài"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trên": 1,
    "Dưới": 1,
    "Đúng": 2,
    "Dài": 2,
    "Đầu": 1,
    "Hướng": "Cột",
    "list": "Xóa,0,0,Xóa,0,0"
  },
  "hint": "Thêm hàng ba:Thêm kết quả đích và quét cột ba ô.",
  "positions": [
    [
      -170,
      -123
    ],
    [
      62,
      -135
    ],
    [
      -30,
      65
    ],
    [
      -30,
      -38
    ],
    [
      -30,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    28,
    100,
    100,
    100
  ],
  "layers": [
    4,
    4,
    3,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo hàng trên hoặc dưới sang phải ít nhất 40 bước để xoay vòng ba số; kéo phải lần nữa để đổi tiếp. Đọc phép tính ngay bên dưới từng số. Bấm Rô-bốt để đánh dấu sáu ô, tìm chuỗi đúng liên tiếp dài nhất theo hàng hoặc cột (hòa ưu tiên hàng trên), xóa đúng chuỗi đó trên bảng Dãy. Thẻ số đặt hai hàng lại.",
    "call": "Xóa chuỗi dài nhất đúng cả hàng lẫn cột",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -70,
                65
              ],
              [
                0,
                65
              ],
              [
                20,
                65
              ]
            ],
            "startActor": 2
          },
          {
            "drag": [
              [
                -70,
                -38
              ],
              [
                0,
                -38
              ],
              [
                20,
                -38
              ]
            ],
            "startActor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trên": 1,
          "Dưới": 1,
          "Đúng": 2,
          "Dài": 2,
          "Đầu": 1,
          "Hướng": "Cột",
          "list": "Xóa,0,0,Xóa,0,0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trên": 0,
          "Dưới": 0,
          "Đúng": 6,
          "Dài": 3,
          "Đầu": 1,
          "Hướng": "Hàng",
          "list": "Xóa,Xóa,Xóa,1,1,1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -70,
                65
              ],
              [
                0,
                65
              ],
              [
                20,
                65
              ]
            ],
            "startActor": 2
          },
          {
            "drag": [
              [
                -70,
                -38
              ],
              [
                0,
                -38
              ],
              [
                20,
                -38
              ]
            ],
            "startActor": 3
          },
          {
            "drag": [
              [
                -70,
                -38
              ],
              [
                0,
                -38
              ],
              [
                20,
                -38
              ]
            ],
            "startActor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trên": 1,
          "Dưới": 2,
          "Đúng": 2,
          "Dài": 1,
          "Đầu": 1,
          "Hướng": "Hàng",
          "list": "Xóa,0,0,0,1,0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -70,
                65
              ],
              [
                0,
                65
              ],
              [
                20,
                65
              ]
            ],
            "startActor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trên": 0,
          "Dưới": 0,
          "Đúng": 6,
          "Dài": 3
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      350,
      178,
      126,
      165
    ]
  },
  "varPositions": {
    "Trên": [
      6,
      6
    ],
    "Dưới": [
      145,
      6
    ],
    "Đúng": [
      280,
      6
    ],
    "Đầu": [
      6,
      34
    ],
    "Dài": [
      145,
      34
    ],
    "Hướng": [
      280,
      34
    ]
  },
  "printCompact": true,
  "printSplit": 8,
  "printBreak": {
    "7": 4
  }
});
