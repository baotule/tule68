makeLesson("S275", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Đáy",
        5
      ],
      [
        "set",
        "Miệng",
        9
      ],
      [
        "set",
        "Mực",
        0
      ],
      [
        "set",
        "Kết",
        0
      ],
      [
        "say",
        "Giữ giọt nước"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "waitFor",
            [
              "pressed"
            ]
          ],
          [
            "if",
            [
              "<",
              [
                "distance",
                "_mouse_"
              ],
              40
            ],
            [
              [
                "set",
                "Mực",
                0
              ],
              [
                "send",
                "Bắt đầu"
              ],
              [
                "until",
                [
                  "not",
                  [
                    "pressed"
                  ]
                ],
                [
                  [
                    "wait",
                    0.2
                  ],
                  [
                    "if",
                    [
                      "pressed"
                    ],
                    [
                      [
                        "add",
                        "Mực",
                        1
                      ]
                    ]
                  ]
                ]
              ],
              [
                "send",
                "Xét"
              ]
            ]
          ],
          [
            "waitFor",
            [
              "not",
              [
                "pressed"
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
        "Xét"
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "Mực"
          ],
          [
            "var",
            "Đáy"
          ]
        ],
        [
          [
            "set",
            "Kết",
            1
          ],
          [
            "say",
            "Non"
          ]
        ],
        [
          [
            "either",
            [
              ">",
              [
                "var",
                "Mực"
              ],
              [
                "var",
                "Miệng"
              ]
            ],
            [
              [
                "set",
                "Kết",
                3
              ],
              [
                "say",
                "Tràn"
              ]
            ],
            [
              [
                "set",
                "Kết",
                2
              ],
              [
                "say",
                "Vừa"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Hiện"
      ]
    ],
    [
      2,
      [
        "receive",
        "Bắt đầu"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "receive",
        "Hiện"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Kết"
          ],
          2
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mực",
    "Đáy",
    "Miệng",
    "Kết"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        0,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Đáy",
        8
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mực": 7,
    "Đáy": 5,
    "Miệng": 9,
    "Kết": 2,
    "thirdWear": 2,
    "say": "Vừa"
  },
  "hint": "Nâng vạch đáy:Đổi 5 thành 8.",
  "positions": [
    [
      -40,
      30
    ],
    [
      125,
      25
    ],
    [
      20,
      -55
    ],
    [
      -90,
      -75
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    50,
    36
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ chuột trên Giọt nước để rót từng giọt, mỗi 0,2 giây. Quan sát Mực. Thả khi 5–9 thì vừa đủ, dưới 5 là non, trên 9 là tràn. Mỗi lượt giữ mới đặt lại Mực.",
    "call": "Báo non, vừa đủ hay tràn vạch",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": -90,
              "y": -75,
              "until": {
                "Mực": 7
              }
            }
          },
          {
            "waitVar": {
              "Kết": 2
            }
          }
        ],
        "expect": {
          "Mực": 7,
          "Đáy": 5,
          "Miệng": 9,
          "Kết": 2,
          "thirdWear": 2,
          "say": "Vừa"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": -90,
              "y": -75,
              "until": {
                "Mực": 3
              }
            }
          },
          {
            "waitVar": {
              "Kết": 1
            }
          }
        ],
        "expect": {
          "Mực": 3,
          "Kết": 1,
          "thirdWear": 1,
          "say": "Non"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": -90,
              "y": -75,
              "until": {
                "Mực": 11
              }
            }
          },
          {
            "waitVar": {
              "Kết": 3
            }
          }
        ],
        "expect": {
          "Mực": 11,
          "Kết": 3,
          "thirdWear": 1,
          "say": "Tràn"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": -90,
              "y": -75,
              "until": {
                "Mực": 5
              }
            }
          },
          {
            "waitVar": {
              "Kết": 2
            }
          }
        ],
        "expect": {
          "Mực": 5,
          "Kết": 2,
          "thirdWear": 2,
          "say": "Vừa"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": -90,
              "y": -75,
              "until": {
                "Mực": 9
              }
            }
          },
          {
            "waitVar": {
              "Kết": 2
            }
          }
        ],
        "expect": {
          "Mực": 9,
          "Kết": 2,
          "thirdWear": 2,
          "say": "Vừa"
        }
      }
    ]
  }
});
