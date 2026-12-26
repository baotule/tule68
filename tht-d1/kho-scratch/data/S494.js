makeLesson("S494", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      0,
      [
        "receive",
        "Mới"
      ],
      [
        "set",
        "Tổ",
        "A"
      ],
      [
        "set",
        "Lượt",
        0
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
        "Cuối A",
        0
      ],
      [
        "set",
        "Cuối B",
        0
      ],
      [
        "set",
        "Dẫn",
        "Chờ"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "ĐiểmL"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Điểm",
        2
      ],
      [
        "send",
        "Ghi"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Điểm",
        4
      ],
      [
        "send",
        "Ghi"
      ]
    ],
    [
      5,
      [
        "click"
      ],
      [
        "set",
        "Điểm",
        6
      ],
      [
        "send",
        "Ghi"
      ]
    ],
    [
      0,
      [
        "receive",
        "Ghi"
      ],
      [
        "if",
        [
          "not",
          [
            "=",
            [
              "var",
              "Tổ"
            ],
            "Xong"
          ]
        ],
        [
          [
            "push",
            [
              "var",
              "Điểm"
            ],
            "Dãy"
          ],
          [
            "push",
            [
              "var",
              "Điểm"
            ],
            "ĐiểmL"
          ],
          [
            "add",
            "Lượt",
            1
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Lượt"
              ],
              3
            ],
            [
              [
                "set",
                "i",
                1
              ],
              [
                "set",
                "Tổng",
                0
              ],
              [
                "set",
                "Thấp",
                6
              ],
              [
                "repeat",
                3,
                [
                  [
                    "add",
                    "Tổng",
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "ĐiểmL"
                    ]
                  ],
                  [
                    "if",
                    [
                      "<",
                      [
                        "item",
                        [
                          "var",
                          "i"
                        ],
                        "ĐiểmL"
                      ],
                      [
                        "var",
                        "Thấp"
                      ]
                    ],
                    [
                      [
                        "set",
                        "Thấp",
                        [
                          "item",
                          [
                            "var",
                            "i"
                          ],
                          "ĐiểmL"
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
                "either",
                [
                  "=",
                  [
                    "var",
                    "Tổ"
                  ],
                  "A"
                ],
                [
                  [
                    "set",
                    "A",
                    [
                      "-",
                      [
                        "var",
                        "Tổng"
                      ],
                      [
                        "var",
                        "Thấp"
                      ]
                    ]
                  ],
                  [
                    "set",
                    "Cuối A",
                    [
                      "var",
                      "Điểm"
                    ]
                  ],
                  [
                    "set",
                    "Tổ",
                    "B"
                  ],
                  [
                    "set",
                    "Lượt",
                    0
                  ],
                  [
                    "wipe",
                    "ĐiểmL"
                  ]
                ],
                [
                  [
                    "set",
                    "B",
                    [
                      "-",
                      [
                        "var",
                        "Tổng"
                      ],
                      [
                        "var",
                        "Thấp"
                      ]
                    ]
                  ],
                  [
                    "set",
                    "Cuối B",
                    [
                      "var",
                      "Điểm"
                    ]
                  ],
                  [
                    "set",
                    "Tổ",
                    "Xong"
                  ],
                  [
                    "either",
                    [
                      "hoặc",
                      [
                        ">",
                        [
                          "var",
                          "A"
                        ],
                        [
                          "var",
                          "B"
                        ]
                      ],
                      [
                        "và",
                        [
                          "=",
                          [
                            "var",
                            "A"
                          ],
                          [
                            "var",
                            "B"
                          ]
                        ],
                        [
                          ">",
                          [
                            "var",
                            "Cuối A"
                          ],
                          [
                            "var",
                            "Cuối B"
                          ]
                        ]
                      ]
                    ],
                    [
                      [
                        "set",
                        "Dẫn",
                        "A"
                      ]
                    ],
                    [
                      [
                        "either",
                        [
                          "hoặc",
                          [
                            ">",
                            [
                              "var",
                              "B"
                            ],
                            [
                              "var",
                              "A"
                            ]
                          ],
                          [
                            "và",
                            [
                              "=",
                              [
                                "var",
                                "A"
                              ],
                              [
                                "var",
                                "B"
                              ]
                            ],
                            [
                              ">",
                              [
                                "var",
                                "Cuối B"
                              ],
                              [
                                "var",
                                "Cuối A"
                              ]
                            ]
                          ]
                        ],
                        [
                          [
                            "set",
                            "Dẫn",
                            "B"
                          ]
                        ],
                        [
                          [
                            "set",
                            "Dẫn",
                            "Hòa"
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Tổ",
    "Điểm",
    "Lượt",
    "A",
    "B",
    "Cuối A",
    "Cuối B",
    "Thấp",
    "i",
    "Tổng",
    "Dẫn"
  ],
  "lists": {
    "Dãy": [],
    "ĐiểmL": []
  },
  "hiddenVars": [
    "Điểm",
    "i",
    "Tổng",
    "Thấp"
  ],
  "bugs": [
    {
      "path": [
        6,
        2,
        2,
        3,
        2,
        4,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "A",
        [
          "var",
          "Tổng"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tổ": "Xong",
    "A": 10,
    "B": 10,
    "Cuối A": 4,
    "Cuối B": 6,
    "Dẫn": "B",
    "list": "2,6,4,4,4,6"
  },
  "hint": "Bốn lượt:Đổi số lần ghi và số phần tử tính.",
  "positions": [
    [
      -165,
      -70
    ],
    [
      165,
      -70
    ],
    [
      0,
      -130
    ],
    [
      -130,
      35
    ],
    [
      0,
      35
    ],
    [
      130,
      35
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    27,
    100,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    4,
    3,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ 2, 4 hoặc 6 để ghi điểm 3 lượt tổ A, rồi 3 lượt tổ B. Với mỗi tổ, bỏ điểm nhỏ nhất, cộng hai điểm còn. Nếu bằng tổng thì lượt cuối lớn hơn dẫn đầu, cùng lượt cuối thì hòa. Nút Mới làm lại.",
    "call": "Hiện phép tính điểm và tổ dẫn đầu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 5
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 5
          }
        ],
        "expect": {
          "Tổ": "Xong",
          "A": 10,
          "B": 10,
          "Cuối A": 4,
          "Cuối B": 6,
          "Dẫn": "B",
          "list": "2,6,4,4,4,6"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 5
          },
          {
            "actor": 5
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "actor": 5
          }
        ],
        "expect": {
          "A": 12,
          "B": 10,
          "Dẫn": "A",
          "list": "6,6,2,4,2,6"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 5
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "actor": 5
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "A": 10,
          "B": 10,
          "Dẫn": "Hòa"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      100,
      90
    ],
    "ĐiểmL": [
      375,
      6,
      100,
      90
    ]
  },
  "varPositions": {
    "Tổ": [
      115,
      6
    ],
    "Lượt": [
      245,
      6
    ],
    "A": [
      115,
      34
    ],
    "B": [
      245,
      34
    ],
    "Cuối A": [
      115,
      62
    ],
    "Cuối B": [
      245,
      62
    ],
    "Dẫn": [
      115,
      90
    ]
  },
  "printCompact": true
});
