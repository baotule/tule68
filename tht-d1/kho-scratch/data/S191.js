makeLesson("S191", {
  "scripts": [
    [
      4,
      [
        "flag"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      4,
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
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        0,
        -80
      ],
      [
        "penColor",
        "#427a91"
      ],
      [
        "width",
        4
      ],
      [
        "set",
        "Đã",
        0
      ],
      [
        "set",
        "Khép",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "YY"
      ],
      [
        "wipe",
        "Điểm"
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
          "<",
          [
            "var",
            "Đã"
          ],
          3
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
            "if",
            [
              "và",
              [
                "<",
                [
                  "var",
                  "X"
                ],
                -10
              ],
              [
                "not",
                [
                  "contains",
                  [
                    "join",
                    [
                      "join",
                      [
                        "var",
                        "X"
                      ],
                      "/"
                    ],
                    [
                      "var",
                      "Y"
                    ]
                  ],
                  "Điểm"
                ]
              ]
            ],
            [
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
                    "/"
                  ],
                  [
                    "var",
                    "Y"
                  ]
                ],
                "Điểm"
              ],
              [
                "push",
                [
                  "var",
                  "X"
                ],
                "Dãy"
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
                "add",
                "Đã",
                1
              ],
              [
                "send",
                "Đỉnh"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đỉnh"
      ],
      [
        "down"
      ],
      [
        "go",
        [
          "var",
          "X"
        ],
        [
          "var",
          "Y"
        ]
      ],
      [
        "up"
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
              "Đã"
            ],
            3
          ],
          [
            "=",
            [
              "var",
              "Khép"
            ],
            0
          ]
        ],
        [
          [
            "set",
            "Khép",
            1
          ],
          [
            "send",
            "Soi"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Soi"
      ],
      [
        "down"
      ],
      [
        "go",
        0,
        80
      ],
      [
        "set",
        "i",
        3
      ],
      [
        "repeat",
        3,
        [
          [
            "go",
            [
              "×",
              -1,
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
            -1
          ]
        ]
      ],
      [
        "go",
        0,
        -80
      ],
      [
        "up"
      ]
    ]
  ],
  "vars": [
    "Đã",
    "i",
    "X",
    "Y",
    "Khép"
  ],
  "lists": {
    "Dãy": [],
    "YY": [],
    "Điểm": []
  },
  "hiddenVars": [
    "i",
    "X",
    "Y"
  ],
  "bugs": [
    {
      "path": [
        6,
        5,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "go",
        [
          "item",
          [
            "var",
            "i"
          ],
          "Dãy"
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
    }
  ],
  "count": 1,
  "tests": {
    "Đã": 3,
    "Khép": 1,
    "list": "-70,-140,-80",
    "lines": 8,
    "maxX": 140,
    "x": 0,
    "y": -80
  },
  "hint": "Cánh nhiều đỉnh:Thử 4 điểm và đọc ngược 4 lần.",
  "positions": [
    [
      0,
      -80
    ],
    [
      0,
      10
    ],
    [
      -85,
      0
    ],
    [
      120,
      -125
    ],
    [
      0,
      -128
    ]
  ],
  "upright": true,
  "sizes": [
    11,
    24,
    100,
    100,
    100
  ],
  "layers": [
    5,
    4,
    1,
    4,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm 3 điểm khác nhau trên vùng cánh trái (x<−10). Bút bắt đầu tại (0,−80), nối 3 điểm và lưu x/y. Bấm nút SOI: đi đến (0,80), đọc các điểm theo thứ tự ngược và đổi dấu x để vẽ cánh phải, rồi khép về (0,−80). Hoa xóa bản vẽ.",
    "call": "Hai cánh nối kín quanh thân",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -70,
              -45
            ],
            "name": "Vùng cánh"
          },
          {
            "point": [
              -70,
              -45
            ],
            "name": "Vùng cánh"
          },
          {
            "point": [
              -140,
              5
            ],
            "name": "Vùng cánh"
          },
          {
            "point": [
              -80,
              55
            ],
            "name": "Vùng cánh"
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Đã": 3,
          "Khép": 1,
          "list": "-70,-140,-80",
          "lines": 8,
          "maxX": 140,
          "x": 0,
          "y": -80
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -60,
              -40
            ],
            "name": "Vùng cánh"
          },
          {
            "point": [
              -100,
              20
            ],
            "name": "Vùng cánh"
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Đã": 2,
          "Khép": 0,
          "lines": 2,
          "x": -100,
          "y": 20
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -90,
              -45
            ],
            "name": "Vùng cánh"
          },
          {
            "point": [
              -120,
              15
            ],
            "name": "Vùng cánh"
          },
          {
            "point": [
              -40,
              50
            ],
            "name": "Vùng cánh"
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Đã": 3,
          "Khép": 1,
          "lines": 8,
          "maxX": 120,
          "list": "-90,-120,-40",
          "x": 0,
          "y": -80
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -90,
              -45
            ],
            "name": "Vùng cánh"
          },
          {
            "point": [
              -120,
              15
            ],
            "name": "Vùng cánh"
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Đã": 0,
          "Khép": 0,
          "lines": 0,
          "list": ""
        }
      }
    ]
  },
  "varPositions": {
    "Đã": [
      6,
      6
    ],
    "Khép": [
      145,
      6
    ]
  },
  "printCompact": true,
  "pen": true
});
