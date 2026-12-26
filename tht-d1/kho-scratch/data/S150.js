makeLesson("S150", {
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
        "go",
        -145,
        -70
      ],
      [
        "set",
        "Chặng",
        1
      ],
      [
        "set",
        "Hướng",
        1
      ],
      [
        "set",
        "Độ dài",
        1
      ],
      [
        "set",
        "Sai đầu",
        0
      ],
      [
        "set",
        "Đã đi",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "send",
        "Tín hiệu"
      ]
    ],
    [
      1,
      [
        "receive",
        "Tín hiệu"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Chặng"
          ],
          4
        ],
        [
          [
            "set",
            "Dấu",
            [
              "item",
              [
                "var",
                "Chặng"
              ],
              "HD"
            ]
          ],
          [
            "set",
            "Nhịp mẫu",
            [
              "item",
              [
                "var",
                "Chặng"
              ],
              "DD"
            ]
          ],
          [
            "say",
            [
              "join",
              [
                "join",
                [
                  "var",
                  "Dấu"
                ],
                ":"
              ],
              [
                "var",
                "Nhịp mẫu"
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "Dấu",
            0
          ],
          [
            "set",
            "Nhịp mẫu",
            0
          ],
          [
            "say",
            "Đến nơi"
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
            "Hướng",
            [
              "-",
              3,
              [
                "var",
                "Hướng"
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
            "Độ dài",
            [
              "-",
              3,
              [
                "var",
                "Độ dài"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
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
              "Chặng"
            ],
            4
          ]
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "either",
            [
              "và",
              [
                "=",
                [
                  "var",
                  "Hướng"
                ],
                [
                  "var",
                  "Dấu"
                ]
              ],
              [
                "=",
                [
                  "var",
                  "Độ dài"
                ],
                [
                  "var",
                  "Nhịp mẫu"
                ]
              ]
            ],
            [
              [
                "say",
                ""
              ],
              [
                "penColor",
                "#F3C460"
              ],
              [
                "width",
                4
              ],
              [
                "down"
              ],
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Hướng"
                  ],
                  1
                ],
                [
                  [
                    "glide",
                    0.3,
                    [
                      "+",
                      [
                        "pos"
                      ],
                      [
                        "×",
                        40,
                        [
                          "var",
                          "Độ dài"
                        ]
                      ]
                    ],
                    [
                      "height"
                    ]
                  ]
                ],
                [
                  [
                    "glide",
                    0.3,
                    [
                      "pos"
                    ],
                    [
                      "+",
                      [
                        "height"
                      ],
                      [
                        "×",
                        40,
                        [
                          "var",
                          "Độ dài"
                        ]
                      ]
                    ]
                  ]
                ]
              ],
              [
                "up"
              ],
              [
                "push",
                [
                  "join",
                  [
                    "join",
                    [
                      "var",
                      "Hướng"
                    ],
                    ":"
                  ],
                  [
                    "var",
                    "Độ dài"
                  ]
                ],
                "Dãy"
              ],
              [
                "add",
                "Đã đi",
                [
                  "×",
                  40,
                  [
                    "var",
                    "Độ dài"
                  ]
                ]
              ],
              [
                "add",
                "Chặng",
                1
              ],
              [
                "send",
                "Tín hiệu"
              ]
            ],
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Sai đầu"
                  ],
                  0
                ],
                [
                  [
                    "set",
                    "Sai đầu",
                    [
                      "var",
                      "Chặng"
                    ]
                  ]
                ]
              ],
              [
                "say",
                "Chưa đúng mã"
              ]
            ]
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chặng",
    "Dấu",
    "Nhịp mẫu",
    "Hướng",
    "Độ dài",
    "Sai đầu",
    "Đã đi",
    "Bận"
  ],
  "lists": {
    "Dãy": [],
    "HD": [
      1,
      2,
      1
    ],
    "DD": [
      2,
      1,
      1
    ]
  },
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        4,
        2,
        2,
        1,
        3,
        0,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Sai đầu",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chặng": 4,
    "Sai đầu": 1,
    "Đã đi": 160,
    "list": "1:2,2:1,1:1",
    "x": -25,
    "y": -30,
    "penLength": 160
  },
  "hint": "Hải trình mới:Thêm hướng trái và một chặng đi về.",
  "positions": [
    [
      -145,
      -70
    ],
    [
      0,
      -135
    ],
    [
      140,
      -135
    ],
    [
      -140,
      -135
    ],
    [
      -25,
      -30
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    33,
    100,
    100,
    65
  ],
  "layers": [
    4,
    3,
    3,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chuông hiển thị hai số Dấu (1 phải, 2 lên) và Nhịp mẫu (1 hoặc 2). Chọn Hướng bằng thẻ trái, Độ dài bằng thẻ phải; bấm Thuyền để giải mã. Đúng thì đi 40 bước mỗi đơn vị và chuyển chặng, sai giữ vị trí và ghi chặng sai đầu tiên. Có 3 chặng, cờ xanh làm lại. Chỉ dùng tín hiệu nhìn.",
    "call": "Hiện hải trình và đoạn hiểu nhầm đầu tiên",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "Chặng": 4,
          "Sai đầu": 1,
          "Đã đi": 160,
          "list": "1:2,2:1,1:1",
          "x": -25,
          "y": -30,
          "penLength": 160
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 0.7
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chặng": 2,
          "Sai đầu": 2,
          "Đã đi": 80,
          "list": "1:2",
          "x": -65,
          "y": -70
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Chặng": 1,
          "Sai đầu": 1,
          "Đã đi": 0,
          "list": "",
          "x": -145,
          "y": -70
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      325,
      6,
      150,
      112
    ]
  },
  "varPositions": {
    "Chặng": [
      6,
      6
    ],
    "Dấu": [
      130,
      6
    ],
    "Nhịp mẫu": [
      6,
      90
    ],
    "Hướng": [
      6,
      34
    ],
    "Độ dài": [
      130,
      34
    ],
    "Sai đầu": [
      6,
      62
    ],
    "Đã đi": [
      130,
      62
    ]
  },
  "printCompact": true,
  "pen": true
});
