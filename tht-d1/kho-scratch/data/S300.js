makeLesson("S300", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "A",
        1
      ],
      [
        "set",
        "B",
        1
      ],
      [
        "set",
        "Đặt A",
        1
      ],
      [
        "set",
        "Đặt B",
        1
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Vòng",
        0
      ],
      [
        "set",
        "Đã qua",
        0
      ],
      [
        "set",
        "Lâu nhất",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      0,
      [
        "receive",
        "Xe qua"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Chọn"
          ],
          "A"
        ],
        [
          [
            "go",
            -175,
            55
          ],
          [
            "glide",
            0.23,
            120,
            55
          ]
        ],
        [
          [
            "go",
            -175,
            -30
          ],
          [
            "glide",
            0.23,
            120,
            -30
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
            "set",
            "Bận",
            1
          ],
          [
            "set",
            "A",
            [
              "var",
              "Đặt A"
            ]
          ],
          [
            "set",
            "B",
            [
              "var",
              "Đặt B"
            ]
          ],
          [
            "set",
            "Vòng",
            0
          ],
          [
            "set",
            "Đợi A",
            0
          ],
          [
            "set",
            "Đợi B",
            0
          ],
          [
            "set",
            "Lâu nhất",
            0
          ],
          [
            "set",
            "Đã qua",
            0
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "repeat",
            3,
            [
              [
                "send",
                "Vòng mới"
              ]
            ]
          ],
          [
            "set",
            "Bận",
            0
          ],
          [
            "say",
            [
              "join",
              "Đợi lâu nhất ",
              [
                "var",
                "Lâu nhất"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Vòng mới"
      ],
      [
        "add",
        "Vòng",
        1
      ],
      [
        "set",
        "Chọn",
        "-"
      ],
      [
        "set",
        "Xanh",
        0
      ],
      [
        "either",
        [
          "và",
          [
            ">",
            [
              "var",
              "A"
            ],
            0
          ],
          [
            "hoặc",
            [
              "=",
              [
                "var",
                "B"
              ],
              0
            ],
            [
              "hoặc",
              [
                "và",
                [
                  ">",
                  [
                    "var",
                    "Đợi A"
                  ],
                  1
                ],
                [
                  "<",
                  [
                    "var",
                    "Đợi B"
                  ],
                  2
                ]
              ],
              [
                "và",
                [
                  "<",
                  [
                    "var",
                    "Đợi B"
                  ],
                  2
                ],
                [
                  "not",
                  [
                    "<",
                    [
                      "var",
                      "A"
                    ],
                    [
                      "var",
                      "B"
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
            "Chọn",
            "A"
          ],
          [
            "set",
            "Xanh",
            [
              "var",
              "A"
            ]
          ]
        ],
        [
          [
            "if",
            [
              ">",
              [
                "var",
                "B"
              ],
              0
            ],
            [
              [
                "set",
                "Chọn",
                "B"
              ],
              [
                "set",
                "Xanh",
                [
                  "var",
                  "B"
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
            "var",
            "Xanh"
          ],
          3
        ],
        [
          [
            "set",
            "Xanh",
            3
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Xanh"
          ],
          0
        ],
        [
          [
            "send",
            "Xanh"
          ],
          [
            "repeat",
            [
              "var",
              "Xanh"
            ],
            [
              [
                "send",
                "Xe qua"
              ],
              [
                "add",
                "Đã qua",
                1
              ],
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Chọn"
                  ],
                  "A"
                ],
                [
                  [
                    "add",
                    "A",
                    -1
                  ]
                ],
                [
                  [
                    "add",
                    "B",
                    -1
                  ]
                ]
              ]
            ]
          ],
          [
            "send",
            "Đỏ"
          ]
        ]
      ],
      [
        "push",
        [
          "join",
          [
            "join",
            [
              "var",
              "Chọn"
            ],
            ":"
          ],
          [
            "var",
            "Xanh"
          ]
        ],
        "Dãy"
      ],
      [
        "either",
        [
          "hoặc",
          [
            "=",
            [
              "var",
              "Chọn"
            ],
            "A"
          ],
          [
            "=",
            [
              "var",
              "A"
            ],
            0
          ]
        ],
        [
          [
            "set",
            "Đợi A",
            0
          ]
        ],
        [
          [
            "add",
            "Đợi A",
            1
          ]
        ]
      ],
      [
        "either",
        [
          "hoặc",
          [
            "=",
            [
              "var",
              "Chọn"
            ],
            "B"
          ],
          [
            "=",
            [
              "var",
              "B"
            ],
            0
          ]
        ],
        [
          [
            "set",
            "Đợi B",
            0
          ]
        ],
        [
          [
            "add",
            "Đợi B",
            1
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Đợi A"
          ],
          [
            "var",
            "Lâu nhất"
          ]
        ],
        [
          [
            "set",
            "Lâu nhất",
            [
              "var",
              "Đợi A"
            ]
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Đợi B"
          ],
          [
            "var",
            "Lâu nhất"
          ]
        ],
        [
          [
            "set",
            "Lâu nhất",
            [
              "var",
              "Đợi B"
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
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
            "nextCostume"
          ],
          [
            "set",
            "Đặt A",
            [
              "-",
              [
                "×",
                3,
                [
                  "costume",
                  "number"
                ]
              ],
              2
            ]
          ],
          [
            "set",
            "A",
            [
              "var",
              "Đặt A"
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
            "nextCostume"
          ],
          [
            "set",
            "Đặt B",
            [
              "-",
              [
                "×",
                3,
                [
                  "costume",
                  "number"
                ]
              ],
              2
            ]
          ],
          [
            "set",
            "B",
            [
              "var",
              "Đặt B"
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Xanh"
      ],
      [
        "effect",
        "color",
        45
      ]
    ],
    [
      1,
      [
        "receive",
        "Đỏ"
      ],
      [
        "effect",
        "color",
        0
      ]
    ]
  ],
  "vars": [
    "A",
    "B",
    "Vòng",
    "Chọn",
    "Xanh",
    "Đợi A",
    "Đợi B",
    "Lâu nhất",
    "Đã qua",
    "Bận",
    "i",
    "Đặt A",
    "Đặt B"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "Bận",
    "Đặt A",
    "Đặt B"
  ],
  "bugs": [
    {
      "path": [
        3,
        6,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Xanh",
        4
      ]
    }
  ],
  "count": 1,
  "tests": {
    "A": 1,
    "B": 0,
    "Vòng": 3,
    "Đã qua": 7,
    "Lâu nhất": 2,
    "list": "A:3,A:3,B:1",
    "Bận": 0
  },
  "hint": "Hàng ba:Thêm hàng, giới hạn đợi 2 vòng.",
  "positions": [
    [
      -170,
      60
    ],
    [
      175,
      0
    ],
    [
      -120,
      -125
    ],
    [
      0,
      -125
    ],
    [
      120,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    32,
    100,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn hàng A/B độc lập 1,4,7 xe bằng hai thẻ. Bấm Chạy: ba vòng đèn, mỗi vòng phục vụ hàng đông hơn, trừ khi hàng kia đã đợi 2 vòng. Đèn xanh 1–3 nhịp, mỗi nhịp một xe qua, không trừ âm. Ghi hàng phục vụ và số vòng đợi lâu nhất.",
    "call": "Báo hàng đợi lâu nhất sau ba vòng",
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
            "actor": 4
          },
          {
            "delay": 5
          }
        ],
        "expect": {
          "A": 1,
          "B": 0,
          "Vòng": 3,
          "Đã qua": 7,
          "Lâu nhất": 2,
          "list": "A:3,A:3,B:1",
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "delay": 5
          }
        ],
        "expect": {
          "A": 0,
          "B": 1,
          "Vòng": 3,
          "Đã qua": 7,
          "Lâu nhất": 2,
          "list": "B:3,B:3,A:1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "A": 0,
          "B": 0,
          "Vòng": 3,
          "Đã qua": 2,
          "Lâu nhất": 1,
          "list": "A:1,B:1,-:0"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      128,
      95
    ]
  },
  "varPositions": {
    "A": [
      150,
      6
    ],
    "B": [
      255,
      6
    ],
    "Vòng": [
      150,
      35
    ],
    "Chọn": [
      255,
      35
    ],
    "Xanh": [
      150,
      64
    ],
    "Lâu nhất": [
      255,
      64
    ],
    "Đợi A": [
      150,
      92
    ],
    "Đợi B": [
      255,
      92
    ],
    "Đã qua": [
      150,
      120
    ]
  },
  "printCompact": true,
  "printSplit": 4,
  "printBreak": {
    "3": 6
  }
});
