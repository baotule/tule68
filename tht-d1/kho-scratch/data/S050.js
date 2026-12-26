makeLesson("S050", {
  "scripts": [
    [
      5,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      5,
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
            "Mới"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Mới"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -100,
        -70
      ],
      [
        "set",
        "Hướng",
        1
      ],
      [
        "set",
        "Dài",
        40
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Đã về",
        0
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
      3,
      [
        "receive",
        "Mới"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      4,
      [
        "receive",
        "Mới"
      ],
      [
        "wear",
        "Một"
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
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "Hướng"
                ],
                4
              ]
            ]
          ],
          [
            "nextCostume"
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
            "Dài",
            [
              "-",
              120,
              [
                "var",
                "Dài"
              ]
            ]
          ],
          [
            "nextCostume"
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
            "=",
            [
              "var",
              "Đã về"
            ],
            0
          ]
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "set",
            "DX",
            [
              "×",
              [
                "var",
                "Dài"
              ],
              [
                "item",
                [
                  "var",
                  "Hướng"
                ],
                "HX"
              ]
            ]
          ],
          [
            "set",
            "DY",
            [
              "×",
              [
                "var",
                "Dài"
              ],
              [
                "item",
                [
                  "var",
                  "Hướng"
                ],
                "HY"
              ]
            ]
          ],
          [
            "set",
            "NX",
            [
              "+",
              [
                "pos"
              ],
              [
                "var",
                "DX"
              ]
            ]
          ],
          [
            "set",
            "NY",
            [
              "+",
              [
                "height"
              ],
              [
                "var",
                "DY"
              ]
            ]
          ],
          [
            "either",
            [
              "và",
              [
                "<",
                [
                  "math",
                  "abs",
                  [
                    "var",
                    "NX"
                  ]
                ],
                181
              ],
              [
                "<",
                [
                  "math",
                  "abs",
                  [
                    "var",
                    "NY"
                  ]
                ],
                101
              ]
            ],
            [
              [
                "penColor",
                "#2378a0"
              ],
              [
                "width",
                4
              ],
              [
                "down"
              ],
              [
                "go",
                [
                  "var",
                  "NX"
                ],
                [
                  "var",
                  "NY"
                ]
              ],
              [
                "up"
              ],
              [
                "push",
                [
                  "var",
                  "DX"
                ],
                "XX"
              ],
              [
                "push",
                [
                  "var",
                  "DY"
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
                      "Hướng"
                    ],
                    ":"
                  ],
                  [
                    "var",
                    "Dài"
                  ]
                ],
                "Dãy"
              ]
            ],
            [
              [
                "say",
                "Ngoài bản đồ"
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
            "và",
            [
              "=",
              [
                "var",
                "Đã về"
              ],
              0
            ],
            [
              ">",
              [
                "length",
                "Dãy"
              ],
              0
            ]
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
            "Về"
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
        "Về"
      ],
      [
        "set",
        "i",
        [
          "length",
          "Dãy"
        ]
      ],
      [
        "penColor",
        "#e2a13c"
      ],
      [
        "width",
        2
      ],
      [
        "down"
      ],
      [
        "repeat",
        [
          "length",
          "Dãy"
        ],
        [
          [
            "glide",
            0.22,
            [
              "-",
              [
                "pos"
              ],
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
              "-",
              [
                "height"
              ],
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "YY"
              ]
            ]
          ],
          [
            "add",
            "i",
            -1
          ]
        ]
      ],
      [
        "up"
      ],
      [
        "set",
        "Đã về",
        1
      ],
      [
        "say",
        [
          "join",
          "Về cổng, ",
          [
            "join",
            [
              "length",
              "Dãy"
            ],
            " đoạn"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Hướng",
    "Dài",
    "DX",
    "DY",
    "NX",
    "NY",
    "i",
    "Bận",
    "Đã về"
  ],
  "lists": {
    "Dãy": [],
    "XX": [],
    "YY": [],
    "HX": [
      1,
      0,
      -1,
      0
    ],
    "HY": [
      0,
      1,
      0,
      -1
    ]
  },
  "hiddenVars": [
    "DX",
    "DY",
    "NX",
    "NY",
    "i",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        9,
        6,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "i",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đã về": 1,
    "x": -100,
    "y": -70,
    "list": "1:40,2:80,3:80",
    "penLength": 400,
    "say": "Về cổng, 3 đoạn"
  },
  "hint": "Lộ trình dài:Thử 5 đoạn quay ngoặt khác nhau.",
  "positions": [
    [
      -100,
      -70
    ],
    [
      180,
      -125
    ],
    [
      -100,
      0
    ],
    [
      -120,
      -130
    ],
    [
      10,
      -130
    ],
    [
      180,
      100
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    24,
    44,
    100,
    100,
    100
  ],
  "layers": [
    5,
    3,
    1,
    3,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn hướng 1 phải, 2 lên, 3 trái, 4 xuống và độ dài 40/80. Bấm Rô-bốt đi từng đoạn, chỉ nhận điểm cuối trong vùng x±180, y±100. Ghi véc-tơ x/y và mã hướng:độ dài. Bấm Bạn nhỏ: đọc danh sách từ cuối về đầu, đổi dấu cả hai véc-tơ để lần theo đường cũ về trường. Nút Mới xóa.",
    "call": "Rô-bốt trở về cổng và đọc lộ trình",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 1.4
          }
        ],
        "expect": {
          "Đã về": 1,
          "x": -100,
          "y": -70,
          "list": "1:40,2:80,3:80",
          "penLength": 400,
          "say": "Về cổng, 3 đoạn"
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
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Đã về": 1,
          "x": -100,
          "y": -70,
          "list": "3:80",
          "penLength": 160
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
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đã về": 0,
          "list": "",
          "x": -100,
          "y": -70,
          "lines": 0,
          "say": "Ngoài bản đồ"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 5
          }
        ],
        "expect": {
          "Đã về": 0,
          "list": "",
          "x": -100,
          "y": -70,
          "lines": 0
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      135,
      95
    ]
  },
  "varPositions": {
    "Hướng": [
      155,
      6
    ],
    "Dài": [
      280,
      6
    ],
    "Đã về": [
      155,
      34
    ]
  },
  "printCompact": true,
  "pen": true
});
