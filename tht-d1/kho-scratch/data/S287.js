makeLesson("S287", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Giữ",
        0
      ],
      [
        "set",
        "Mở",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Báo",
        "Giữ cửa"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      1,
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
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "+",
            [
              "var",
              "Mở"
            ],
            [
              "var",
              "Bận"
            ]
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
            "Giữ",
            0
          ],
          [
            "set",
            "Báo",
            "Đang giữ"
          ],
          [
            "until",
            [
              "hoặc",
              [
                "hoặc",
                [
                  "not",
                  [
                    "pressed"
                  ]
                ],
                [
                  ">",
                  [
                    "distance",
                    "_mouse_"
                  ],
                  50
                ]
              ],
              [
                "=",
                [
                  "var",
                  "Giữ"
                ],
                3
              ]
            ],
            [
              [
                "reset"
              ],
              [
                "waitFor",
                [
                  "hoặc",
                  [
                    "hoặc",
                    [
                      "not",
                      [
                        "pressed"
                      ]
                    ],
                    [
                      ">",
                      [
                        "distance",
                        "_mouse_"
                      ],
                      50
                    ]
                  ],
                  [
                    ">",
                    [
                      "timer"
                    ],
                    0.5
                  ]
                ]
              ],
              [
                "if",
                [
                  "not",
                  [
                    "hoặc",
                    [
                      "not",
                      [
                        "pressed"
                      ]
                    ],
                    [
                      ">",
                      [
                        "distance",
                        "_mouse_"
                      ],
                      50
                    ]
                  ]
                ],
                [
                  [
                    "add",
                    "Giữ",
                    1
                  ]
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
                "Giữ"
              ],
              3
            ],
            [
              [
                "set",
                "Mở",
                1
              ],
              [
                "set",
                "Báo",
                "Đã mở"
              ],
              [
                "wear",
                "Hai"
              ],
              [
                "send",
                "Mở"
              ]
            ],
            [
              [
                "set",
                "Giữ",
                0
              ],
              [
                "set",
                "Báo",
                "Thử lại"
              ],
              [
                "send",
                "Lại"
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
        "receive",
        "Mở"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      2,
      [
        "receive",
        "Mở"
      ],
      [
        "say",
        "Đủ 3 nhịp"
      ]
    ],
    [
      0,
      [
        "receive",
        "Lại"
      ],
      [
        "say",
        "Giữ liền nhé"
      ]
    ]
  ],
  "vars": [
    "Giữ",
    "Mở",
    "Báo",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        2,
        2,
        2,
        4,
        3,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Giữ",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giữ": 0,
    "Mở": 0,
    "Báo": "Thử lại",
    "otherWear": 1,
    "fourthWear": 1
  },
  "hint": "Đổi thời gian:Thử yêu cầu 4 nhịp liên tục.",
  "positions": [
    [
      -145,
      -90
    ],
    [
      145,
      -70
    ],
    [
      140,
      100
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    35,
    26,
    88
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ chuột liên tục trên Cửa trăng. Mỗi nửa giây còn giữ đúng vùng cửa thì Giữ tăng một. Rời tay sớm hoặc kéo ra khỏi cửa: Giữ về 0, ổ khóa vẫn đóng. Đủ 3 nhịp liền mới mở, cờ xanh khóa lại.",
    "call": "Ổ khóa chỉ mở sau lần giữ liền mạch",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": 0,
              "y": 0,
              "actor": 3,
              "until": {
                "Giữ": 2
              }
            }
          },
          {
            "delay": 0.3
          }
        ],
        "expect": {
          "Giữ": 0,
          "Mở": 0,
          "Báo": "Thử lại",
          "otherWear": 1,
          "fourthWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": 0,
              "y": 0,
              "actor": 3,
              "until": {
                "Giữ": 3
              }
            }
          },
          {
            "delay": 0.3
          }
        ],
        "expect": {
          "Giữ": 3,
          "Mở": 1,
          "Báo": "Đã mở",
          "otherWear": 2,
          "fourthWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "hold": {
              "x": 0,
              "y": 0,
              "actor": 3,
              "until": {
                "Giữ": 1
              }
            }
          },
          {
            "delay": 0.3
          },
          {
            "hold": {
              "x": 0,
              "y": 0,
              "actor": 3,
              "until": {
                "Giữ": 2
              }
            }
          },
          {
            "delay": 0.3
          }
        ],
        "expect": {
          "Giữ": 0,
          "Mở": 0,
          "otherWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                0
              ],
              [
                0,
                0
              ],
              [
                0,
                0
              ],
              [
                90,
                0
              ]
            ],
            "startActor": 3
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Giữ": 0,
          "Mở": 0
        }
      }
    ]
  },
  "printCompact": true
});
