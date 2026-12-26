makeLesson("S438", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Trễ B",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Gặp",
        0
      ],
      [
        "send",
        "Đầu"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        0,
        105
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
            "Trễ B",
            [
              "-",
              2,
              [
                "var",
                "Trễ B"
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
            "set",
            "Bận",
            1
          ],
          [
            "set",
            "Phút",
            0
          ],
          [
            "set",
            "Gặp",
            0
          ],
          [
            "send",
            "Đầu"
          ],
          [
            "repeat",
            8,
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Gặp"
                  ],
                  0
                ],
                [
                  [
                    "add",
                    "Phút",
                    1
                  ],
                  [
                    "send",
                    "A"
                  ],
                  [
                    "send",
                    "B"
                  ],
                  [
                    "if",
                    [
                      "not",
                      [
                        "<",
                        [
                          "+",
                          [
                            "var",
                            "A đi"
                          ],
                          [
                            "var",
                            "B đi"
                          ]
                        ],
                        300
                      ]
                    ],
                    [
                      [
                        "set",
                        "Gặp",
                        [
                          "var",
                          "Phút"
                        ]
                      ]
                    ]
                  ],
                  [
                    "wait",
                    0.1
                  ]
                ]
              ]
            ]
          ],
          [
            "go",
            [
              "+",
              -150,
              [
                "var",
                "A đi"
              ]
            ],
            105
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
        "Đầu"
      ],
      [
        "go",
        -150,
        -35
      ],
      [
        "set",
        "A đi",
        0
      ]
    ],
    [
      2,
      [
        "receive",
        "Đầu"
      ],
      [
        "go",
        150,
        20
      ],
      [
        "set",
        "B đi",
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "A"
      ],
      [
        "set",
        "A đi",
        [
          "+",
          [
            "var",
            "A đi"
          ],
          30
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "+",
            [
              "var",
              "A đi"
            ],
            [
              "var",
              "B đi"
            ]
          ],
          300
        ],
        [
          [
            "set",
            "A đi",
            [
              "-",
              300,
              [
                "var",
                "B đi"
              ]
            ]
          ]
        ]
      ],
      [
        "x",
        [
          "+",
          -150,
          [
            "var",
            "A đi"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "B"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Phút"
          ],
          [
            "var",
            "Trễ B"
          ]
        ],
        [
          [
            "add",
            "B đi",
            20
          ],
          [
            "if",
            [
              ">",
              [
                "+",
                [
                  "var",
                  "A đi"
                ],
                [
                  "var",
                  "B đi"
                ]
              ],
              300
            ],
            [
              [
                "set",
                "B đi",
                [
                  "-",
                  300,
                  [
                    "var",
                    "A đi"
                  ]
                ]
              ]
            ]
          ],
          [
            "x",
            [
              "-",
              150,
              [
                "var",
                "B đi"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trễ B",
    "Phút",
    "A đi",
    "B đi",
    "Gặp",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        7,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "B đi",
        30
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trễ B": 0,
    "Phút": 6,
    "A đi": 180,
    "B đi": 120,
    "Gặp": 6,
    "x": 30,
    "thirdX": 30,
    "fourthX": 30
  },
  "hint": "Chuyến muộn:Thử trễ một phút và so vị trí gặp.",
  "positions": [
    [
      -150,
      -35
    ],
    [
      170,
      -115
    ],
    [
      150,
      20
    ],
    [
      0,
      105
    ]
  ],
  "upright": true,
  "sizes": [
    22,
    25,
    40,
    30
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Hai bến cách 300 bước. A đi 30 bước/phút; B đi 20 bước/phút, trễ 0 hoặc 2 phút (bấm Cá). Bấm Phao để bắt đầu. Hai thuyền tiến theo phút, dừng khi tổng đường đủ 300. Ở phút cuối đi vừa phần còn lại, phao đánh dấu điểm gặp.",
    "call": "Đánh dấu thời gian và chỗ gặp",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Trễ B": 0,
          "Phút": 6,
          "A đi": 180,
          "B đi": 120,
          "Gặp": 6,
          "x": 30,
          "thirdX": 30,
          "fourthX": 30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Trễ B": 2,
          "Phút": 7,
          "A đi": 210,
          "B đi": 90,
          "Gặp": 7,
          "x": 60,
          "thirdX": 60,
          "fourthX": 60
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Gặp": 6,
          "x": 30,
          "thirdX": 30
        }
      }
    ]
  },
  "printCompact": true
});
