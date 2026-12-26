makeLesson("S384", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Dài",
        2
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "set",
        "Kỷ lục",
        0
      ],
      [
        "set",
        "Pha",
        0
      ],
      [
        "wear",
        "Bốn"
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
            "Pha"
          ],
          0
        ],
        [
          [
            "set",
            "Pha",
            1
          ],
          [
            "together",
            "Chiếu"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Chiếu"
      ],
      [
        "set",
        "Vị trí",
        1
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
        [
          "var",
          "Dài"
        ],
        [
          [
            "wear",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Mẫu"
            ]
          ],
          [
            "wait",
            0.45
          ],
          [
            "wear",
            "Bốn"
          ],
          [
            "wait",
            0.25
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
        "Pha",
        2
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
            "Pha"
          ],
          2
        ],
        [
          [
            "set",
            "Chọn",
            [
              "round",
              [
                "+",
                2,
                [
                  "/",
                  [
                    "mx"
                  ],
                  100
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
                "Chọn"
              ],
              [
                "item",
                [
                  "var",
                  "Vị trí"
                ],
                "Mẫu"
              ]
            ],
            [
              [
                "add",
                "Đúng",
                1
              ],
              [
                "add",
                "Vị trí",
                1
              ],
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "Vị trí"
                  ],
                  [
                    "var",
                    "Dài"
                  ]
                ],
                [
                  [
                    "set",
                    "Kỷ lục",
                    [
                      "var",
                      "Dài"
                    ]
                  ],
                  [
                    "if",
                    [
                      "<",
                      [
                        "var",
                        "Dài"
                      ],
                      6
                    ],
                    [
                      [
                        "add",
                        "Dài",
                        1
                      ]
                    ]
                  ],
                  [
                    "set",
                    "Pha",
                    0
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Pha",
                0
              ],
              [
                "say",
                "Xem lại"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Dài",
    "Đúng",
    "Vị trí",
    "Pha",
    "Chọn",
    "i",
    "Kỷ lục"
  ],
  "lists": {
    "Mẫu": [
      1,
      3,
      2,
      1,
      2,
      3
    ]
  },
  "hiddenVars": [
    "i",
    "Chọn",
    "Pha"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Chọn"
        ],
        [
          "item",
          1,
          "Mẫu"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Dài": 3,
    "Đúng": 2,
    "Kỷ lục": 2,
    "Pha": 0,
    "Vị trí": 3,
    "fourthWear": 4
  },
  "hint": "Dãy mới:Đổi Mẫu, thử hai lượt.",
  "positions": [
    [
      -165,
      -112
    ],
    [
      165,
      -112
    ],
    [
      0,
      -95
    ],
    [
      0,
      35
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    60,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Cửa trăng xem dãy 2 đèn đầu, từng ô sáng rồi tắt. Sau khi hết dãy, bấm các ô A/B/C theo thứ tự. Đúng hết thì kỷ lục tăng và lượt sau có thêm một đèn; sai thì phải xem lại cùng mức. Không nhận bấm lúc đang chiếu.",
    "call": "Ghi độ dài dãy nhớ đúng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.8
          },
          {
            "point": [
              -100,
              35
            ],
            "name": "Bộ đèn"
          },
          {
            "point": [
              100,
              35
            ],
            "name": "Bộ đèn"
          }
        ],
        "expect": {
          "Dài": 3,
          "Đúng": 2,
          "Kỷ lục": 2,
          "Pha": 0,
          "Vị trí": 3,
          "fourthWear": 4
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.8
          },
          {
            "point": [
              0,
              35
            ],
            "name": "Bộ đèn"
          }
        ],
        "expect": {
          "Dài": 2,
          "Đúng": 0,
          "Kỷ lục": 0,
          "Pha": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.8
          },
          {
            "point": [
              -100,
              35
            ],
            "name": "Bộ đèn"
          },
          {
            "point": [
              100,
              35
            ],
            "name": "Bộ đèn"
          },
          {
            "actor": 2
          },
          {
            "delay": 2.6
          },
          {
            "point": [
              -100,
              35
            ],
            "name": "Bộ đèn"
          },
          {
            "point": [
              100,
              35
            ],
            "name": "Bộ đèn"
          },
          {
            "point": [
              0,
              35
            ],
            "name": "Bộ đèn"
          }
        ],
        "expect": {
          "Dài": 4,
          "Đúng": 3,
          "Kỷ lục": 3,
          "Pha": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.2
          },
          {
            "point": [
              100,
              35
            ],
            "name": "Bộ đèn"
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Dài": 2,
          "Đúng": 0,
          "Pha": 2,
          "Vị trí": 1
        }
      }
    ]
  },
  "varPositions": {
    "Dài": [
      6,
      6
    ],
    "Đúng": [
      145,
      6
    ],
    "Vị trí": [
      285,
      6
    ],
    "Kỷ lục": [
      6,
      34
    ]
  }
});
