makeLesson("S200", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "set",
        "Màu",
        1
      ],
      [
        "set",
        "Ô",
        0
      ],
      [
        "set",
        "Nhóm",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "ÔL"
      ],
      [
        "wipe",
        "Cũ"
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
            "replace",
            [
              "var",
              "i"
            ],
            0,
            "Dãy"
          ],
          [
            "add",
            "i",
            1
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
            "Màu",
            [
              "mod",
              [
                "+",
                [
                  "var",
                  "Màu"
                ],
                1
              ],
              3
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
            "set",
            "Cột",
            [
              "+",
              1,
              [
                "math",
                "floor",
                [
                  "/",
                  [
                    "+",
                    [
                      "mx"
                    ],
                    105
                  ],
                  70
                ]
              ]
            ]
          ],
          [
            "set",
            "Hàng",
            [
              "+",
              1,
              [
                "math",
                "floor",
                [
                  "/",
                  [
                    "-",
                    70,
                    [
                      "my"
                    ]
                  ],
                  70
                ]
              ]
            ]
          ],
          [
            "set",
            "Ô",
            [
              "+",
              [
                "×",
                3,
                [
                  "-",
                  [
                    "var",
                    "Hàng"
                  ],
                  1
                ]
              ],
              [
                "var",
                "Cột"
              ]
            ]
          ],
          [
            "if",
            [
              "và",
              [
                ">",
                [
                  "var",
                  "Ô"
                ],
                0
              ],
              [
                "<",
                [
                  "var",
                  "Ô"
                ],
                7
              ]
            ],
            [
              [
                "if",
                [
                  "not",
                  [
                    "=",
                    [
                      "item",
                      [
                        "var",
                        "Ô"
                      ],
                      "Dãy"
                    ],
                    [
                      "var",
                      "Màu"
                    ]
                  ]
                ],
                [
                  [
                    "push",
                    [
                      "var",
                      "Ô"
                    ],
                    "ÔL"
                  ],
                  [
                    "push",
                    [
                      "item",
                      [
                        "var",
                        "Ô"
                      ],
                      "Dãy"
                    ],
                    "Cũ"
                  ],
                  [
                    "replace",
                    [
                      "var",
                      "Ô"
                    ],
                    [
                      "var",
                      "Màu"
                    ],
                    "Dãy"
                  ],
                  [
                    "send",
                    "Dựng"
                  ]
                ]
              ]
            ]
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
              "length",
              "ÔL"
            ],
            0
          ]
        ],
        [
          [
            "set",
            "Ô",
            [
              "item",
              [
                "length",
                "ÔL"
              ],
              "ÔL"
            ]
          ],
          [
            "replace",
            [
              "var",
              "Ô"
            ],
            [
              "item",
              [
                "length",
                "Cũ"
              ],
              "Cũ"
            ],
            "Dãy"
          ],
          [
            "del",
            "last",
            "ÔL"
          ],
          [
            "del",
            "last",
            "Cũ"
          ],
          [
            "send",
            "Dựng"
          ]
        ]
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
            "send",
            "Dựng"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Dựng"
      ],
      [
        "set",
        "Bận",
        1
      ],
      [
        "clear"
      ],
      [
        "width",
        48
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
        "set",
        "Nhóm",
        0
      ],
      [
        "set",
        "Trước",
        0
      ],
      [
        "repeat",
        6,
        [
          [
            "set",
            "Hàng",
            [
              "math",
              "floor",
              [
                "/",
                [
                  "-",
                  [
                    "var",
                    "i"
                  ],
                  1
                ],
                3
              ]
            ]
          ],
          [
            "set",
            "Cột",
            [
              "mod",
              [
                "-",
                [
                  "var",
                  "i"
                ],
                1
              ],
              3
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Cột"
              ],
              0
            ],
            [
              [
                "set",
                "Trước",
                0
              ]
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Dãy"
              ],
              0
            ],
            [
              [
                "if",
                [
                  "not",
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
                    [
                      "var",
                      "Trước"
                    ]
                  ]
                ],
                [
                  [
                    "add",
                    "Nhóm",
                    1
                  ]
                ]
              ],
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
                    "penColor",
                    "#408ead"
                  ]
                ],
                [
                  [
                    "penColor",
                    "#e3a15a"
                  ]
                ]
              ],
              [
                "go",
                [
                  "+",
                  -76,
                  [
                    "×",
                    70,
                    [
                      "var",
                      "Cột"
                    ]
                  ]
                ],
                [
                  "-",
                  35,
                  [
                    "×",
                    70,
                    [
                      "var",
                      "Hàng"
                    ]
                  ]
                ]
              ],
              [
                "down"
              ],
              [
                "dx",
                12
              ],
              [
                "up"
              ]
            ]
          ],
          [
            "set",
            "Trước",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Dãy"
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
        "go",
        -120,
        65
      ],
      [
        "set",
        "Bận",
        0
      ]
    ]
  ],
  "vars": [
    "Màu",
    "Ô",
    "Nhóm",
    "i",
    "Hàng",
    "Cột",
    "Bận",
    "Trước"
  ],
  "lists": {
    "Dãy": [
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "ÔL": [],
    "Cũ": []
  },
  "hiddenVars": [
    "i",
    "Hàng",
    "Cột",
    "Bận",
    "Trước"
  ],
  "bugs": [
    {
      "path": [
        5,
        9,
        2,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Trước",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Màu": 2,
    "list": "1,1,2,1,0,0",
    "Nhóm": 3,
    "lines": 4,
    "penLength": 48
  },
  "hint": "Ảnh nhiều hàng:Thử lưới 3×3 và quy tắc nhóm theo hàng.",
  "positions": [
    [
      -120,
      65
    ],
    [
      178,
      -125
    ],
    [
      -165,
      -125
    ],
    [
      0,
      0
    ],
    [
      0,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    9,
    27,
    28,
    100,
    100
  ],
  "layers": [
    5,
    3,
    3,
    1,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn Thẻ số đổi màu 1 (xanh), 2 (cam), 0 (tẩy). Bấm ô lưới 2 hàng ×3 cột để tô; mỗi lần thực sự đổi màu lưu mã ô và màu cũ. Nhóm đếm các dải màu liền nhau theo từng hàng, không nối qua mép hàng. Nút Hoàn tác trả lại màu trước của đúng ô sau cùng. Bấm Rô-bốt dựng lại bản vẽ từ Dãy màu đã lưu.",
    "call": "Phục dựng tranh từ dãy màu đã lưu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -70,
              35
            ],
            "name": "Lưới điểm ảnh"
          },
          {
            "point": [
              0,
              35
            ],
            "name": "Lưới điểm ảnh"
          },
          {
            "point": [
              -70,
              -35
            ],
            "name": "Lưới điểm ảnh"
          },
          {
            "actor": 2
          },
          {
            "point": [
              70,
              35
            ],
            "name": "Lưới điểm ảnh"
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Màu": 2,
          "list": "1,1,2,1,0,0",
          "Nhóm": 3,
          "lines": 4,
          "penLength": 48
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -70,
              35
            ],
            "name": "Lưới điểm ảnh"
          },
          {
            "actor": 2
          },
          {
            "point": [
              -70,
              35
            ],
            "name": "Lưới điểm ảnh"
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Màu": 2,
          "list": "1,0,0,0,0,0",
          "Nhóm": 1,
          "lines": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -70,
              35
            ],
            "name": "Lưới điểm ảnh"
          },
          {
            "point": [
              70,
              35
            ],
            "name": "Lưới điểm ảnh"
          },
          {
            "point": [
              -70,
              35
            ],
            "name": "Lưới điểm ảnh"
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Màu": 1,
          "list": "1,0,0,0,0,0",
          "Nhóm": 1,
          "lines": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -70,
              35
            ],
            "name": "Lưới điểm ảnh"
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "point": [
              -70,
              35
            ],
            "name": "Lưới điểm ảnh"
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Màu": 0,
          "list": "0,0,0,0,0,0",
          "Nhóm": 0,
          "lines": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      115,
      120
    ]
  },
  "varPositions": {
    "Màu": [
      135,
      6
    ],
    "Ô": [
      245,
      6
    ],
    "Nhóm": [
      135,
      34
    ]
  },
  "printCompact": true,
  "pen": true
});
