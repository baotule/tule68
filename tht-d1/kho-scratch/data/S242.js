makeLesson("S242", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Cạnh",
        2
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "send",
        "Xóa"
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
            "Cạnh",
            [
              "+",
              2,
              [
                "mod",
                [
                  "-",
                  [
                    "var",
                    "Cạnh"
                  ],
                  1
                ],
                4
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
        "set",
        "Ô",
        0
      ],
      [
        "set",
        "Lớp",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -90,
        -80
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
            "Bận",
            1
          ],
          [
            "together",
            "Lưới"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Lưới"
      ],
      [
        "send",
        "Xóa"
      ],
      [
        "penColor",
        "#315b7c"
      ],
      [
        "width",
        4
      ],
      [
        "repeat",
        [
          "var",
          "Cạnh"
        ],
        [
          [
            "add",
            "Lớp",
            1
          ],
          [
            "set",
            "i",
            0
          ],
          [
            "repeat",
            [
              "-",
              [
                "×",
                2,
                [
                  "var",
                  "Lớp"
                ]
              ],
              1
            ],
            [
              [
                "either",
                [
                  "<",
                  [
                    "var",
                    "i"
                  ],
                  [
                    "var",
                    "Lớp"
                  ]
                ],
                [
                  [
                    "go",
                    [
                      "+",
                      -90,
                      [
                        "×",
                        28,
                        [
                          "var",
                          "i"
                        ]
                      ]
                    ],
                    [
                      "+",
                      -80,
                      [
                        "×",
                        28,
                        [
                          "-",
                          [
                            "var",
                            "Lớp"
                          ],
                          1
                        ]
                      ]
                    ]
                  ]
                ],
                [
                  [
                    "go",
                    [
                      "+",
                      -90,
                      [
                        "×",
                        28,
                        [
                          "-",
                          [
                            "var",
                            "Lớp"
                          ],
                          1
                        ]
                      ]
                    ],
                    [
                      "+",
                      -80,
                      [
                        "×",
                        28,
                        [
                          "-",
                          [
                            "var",
                            "i"
                          ],
                          [
                            "var",
                            "Lớp"
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ],
              [
                "send",
                "Ô vuông"
              ],
              [
                "add",
                "Ô",
                1
              ],
              [
                "add",
                "i",
                1
              ]
            ]
          ],
          [
            "push",
            [
              "-",
              [
                "×",
                2,
                [
                  "var",
                  "Lớp"
                ]
              ],
              1
            ],
            "Dãy"
          ],
          [
            "penHue",
            "color",
            20
          ]
        ]
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Ô vuông"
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
            "move",
            28
          ],
          [
            "turn",
            -90
          ]
        ]
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Cạnh",
    "Lớp",
    "Ô",
    "i",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        5,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "repeat",
        [
          "×",
          2,
          [
            "var",
            "Lớp"
          ]
        ],
        [
          [
            "either",
            [
              "<",
              [
                "var",
                "i"
              ],
              [
                "var",
                "Lớp"
              ]
            ],
            [
              [
                "go",
                [
                  "+",
                  -90,
                  [
                    "×",
                    28,
                    [
                      "var",
                      "i"
                    ]
                  ]
                ],
                [
                  "+",
                  -80,
                  [
                    "×",
                    28,
                    [
                      "-",
                      [
                        "var",
                        "Lớp"
                      ],
                      1
                    ]
                  ]
                ]
              ]
            ],
            [
              [
                "go",
                [
                  "+",
                  -90,
                  [
                    "×",
                    28,
                    [
                      "-",
                      [
                        "var",
                        "Lớp"
                      ],
                      1
                    ]
                  ]
                ],
                [
                  "+",
                  -80,
                  [
                    "×",
                    28,
                    [
                      "-",
                      [
                        "var",
                        "i"
                      ],
                      [
                        "var",
                        "Lớp"
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ],
          [
            "send",
            "Ô vuông"
          ],
          [
            "add",
            "Ô",
            1
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cạnh": 2,
    "Lớp": 2,
    "Ô": 4,
    "list": "1,3",
    "lines": 16,
    "penLength": 448
  },
  "hint": "Cạnh sáu:Thêm n=6 và kiểm 1+3+…+11.",
  "positions": [
    [
      -90,
      -80
    ],
    [
      55,
      -125
    ],
    [
      -165,
      35
    ],
    [
      170,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    12,
    27,
    100,
    75
  ],
  "layers": [
    4,
    2,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ Cạnh để chọn 2,3,4,5. Bấm Rô-bốt: mỗi lớp k thêm hàng trên gồm k ô và cột phải gồm k-1 ô, không trùng góc; Bút vẽ từng ô vuông cạnh 28. Ô đếm tổng; Dãy ghi 1,3,5,7,9 theo lớp. Nút Xóa dọn nét.",
    "call": "Bảng cho thấy số ô bằng cạnh nhân cạnh",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Cạnh": 2,
          "Lớp": 2,
          "Ô": 4,
          "list": "1,3",
          "lines": 16,
          "penLength": 448
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Cạnh": 3,
          "Lớp": 3,
          "Ô": 9,
          "list": "1,3,5",
          "lines": 36,
          "penLength": 1008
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
            "actor": 1
          },
          {
            "delay": 4
          }
        ],
        "expect": {
          "Cạnh": 5,
          "Lớp": 5,
          "Ô": 25,
          "list": "1,3,5,7,9",
          "lines": 100,
          "penLength": 2800
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Ô": 0,
          "Lớp": 0,
          "list": "",
          "penLength": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      335,
      100,
      130,
      145
    ]
  },
  "varPositions": {
    "Cạnh": [
      6,
      6
    ],
    "Lớp": [
      6,
      34
    ],
    "Ô": [
      6,
      62
    ]
  },
  "printCompact": true,
  "pen": true
});
