makeLesson("S192", {
  "scripts": [
    [
      4,
      [
        "flag"
      ],
      [
        "set",
        "Hàng",
        2
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      5,
      [
        "flag"
      ],
      [
        "set",
        "Cột",
        2
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Hàng",
        [
          "+",
          2,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Hàng"
              ],
              1
            ],
            3
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      5,
      [
        "click"
      ],
      [
        "set",
        "Cột",
        [
          "+",
          2,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Cột"
              ],
              1
            ],
            3
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      2,
      [
        "flag"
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
        "send",
        "Xóa"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Tô"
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
        "go",
        -60,
        60
      ],
      [
        "set",
        "Ô",
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Tô"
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
        "r",
        1
      ],
      [
        "penColor",
        "#2c9d87"
      ],
      [
        "width",
        30
      ],
      [
        "repeat",
        [
          "var",
          "Hàng"
        ],
        [
          [
            "set",
            "c",
            1
          ],
          [
            "repeat",
            [
              "var",
              "Cột"
            ],
            [
              [
                "go",
                [
                  "-",
                  -64,
                  [
                    "×",
                    -40,
                    [
                      "-",
                      [
                        "var",
                        "c"
                      ],
                      1
                    ]
                  ]
                ],
                [
                  "-",
                  60,
                  [
                    "×",
                    40,
                    [
                      "-",
                      [
                        "var",
                        "r"
                      ],
                      1
                    ]
                  ]
                ]
              ],
              [
                "down"
              ],
              [
                "dx",
                8
              ],
              [
                "up"
              ],
              [
                "add",
                "Ô",
                1
              ],
              [
                "add",
                "c",
                1
              ]
            ]
          ],
          [
            "add",
            "r",
            1
          ]
        ]
      ],
      [
        "width",
        3
      ],
      [
        "penColor",
        "#2771bd"
      ],
      [
        "go",
        -80,
        [
          "-",
          80,
          [
            "×",
            40,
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
        "x",
        80
      ],
      [
        "up"
      ],
      [
        "penColor",
        "#be7a2d"
      ],
      [
        "go",
        [
          "+",
          -80,
          [
            "×",
            40,
            [
              "var",
              "Cột"
            ]
          ]
        ],
        80
      ],
      [
        "down"
      ],
      [
        "sety",
        -80
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Hàng",
    "Cột",
    "Ô",
    "r",
    "c"
  ],
  "lists": {},
  "hiddenVars": [
    "r",
    "c"
  ],
  "bugs": [
    {
      "path": [
        8,
        8,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "repeat",
        [
          "var",
          "Hàng"
        ],
        [
          [
            "go",
            [
              "-",
              -64,
              [
                "×",
                -40,
                [
                  "-",
                  [
                    "var",
                    "c"
                  ],
                  1
                ]
              ]
            ],
            [
              "-",
              60,
              [
                "×",
                40,
                [
                  "-",
                  [
                    "var",
                    "r"
                  ],
                  1
                ]
              ]
            ]
          ],
          [
            "down"
          ],
          [
            "dx",
            8
          ],
          [
            "up"
          ],
          [
            "add",
            "Ô",
            1
          ],
          [
            "add",
            "c",
            1
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Hàng": 3,
    "Cột": 4,
    "Ô": 12,
    "lines": 14,
    "penLength": 416
  },
  "hint": "Lưới 5×5:Thêm hàng và cột thứ năm, thử 3×5.",
  "positions": [
    [
      -60,
      60
    ],
    [
      -185,
      -125
    ],
    [
      185,
      -125
    ],
    [
      0,
      0
    ],
    [
      -65,
      -125
    ],
    [
      65,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    11,
    26,
    24,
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
    "guide": "Chọn 2/3/4 hàng và 2/3/4 cột bằng hai thẻ. Bấm Rô-bốt để Bút tô riêng giao: hàng từ trên xuống, cột từ trái sang. Đường viền hai dải có màu khác nhau, mỗi ô giao có một nét dày. Thẻ số xóa.",
    "call": "Số ô tô bằng tích hai thẻ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 5
          },
          {
            "actor": 5
          },
          {
            "actor": 1
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "Hàng": 3,
          "Cột": 4,
          "Ô": 12,
          "lines": 14,
          "penLength": 416
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "Hàng": 2,
          "Cột": 2,
          "Ô": 4,
          "lines": 6,
          "penLength": 352
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "Hàng": 4,
          "Cột": 2,
          "Ô": 8,
          "lines": 10,
          "penLength": 384
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 0.7
          },
          {
            "actor": 2
          },
          {
            "delay": 0.3
          }
        ],
        "expect": {
          "Ô": 0,
          "lines": 0,
          "penLength": 0
        }
      }
    ]
  },
  "varPositions": {
    "Hàng": [
      6,
      6
    ],
    "Cột": [
      145,
      6
    ],
    "Ô": [
      285,
      6
    ]
  },
  "printCompact": true,
  "pen": true
});
