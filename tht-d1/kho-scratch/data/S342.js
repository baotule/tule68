makeLesson("S342", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Cặp",
        0
      ],
      [
        "set",
        "Thừa",
        0
      ],
      [
        "set",
        "Trước",
        0
      ],
      [
        "set",
        "Bận",
        0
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
            "Đã"
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "show"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "go",
        -175,
        20
      ],
      [
        "repeat",
        5,
        [
          [
            "clone",
            "_myself_"
          ],
          [
            "dx",
            70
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
            "Chọn",
            [
              "+",
              1,
              [
                "round",
                [
                  "/",
                  [
                    "+",
                    [
                      "pos"
                    ],
                    175
                  ],
                  70
                ]
              ]
            ]
          ],
          [
            "if",
            [
              "và",
              [
                "=",
                [
                  "item",
                  [
                    "var",
                    "Chọn"
                  ],
                  "Đã"
                ],
                0
              ],
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Chọn"
                  ],
                  [
                    "var",
                    "Trước"
                  ]
                ]
              ]
            ],
            [
              [
                "wear",
                [
                  "item",
                  [
                    "var",
                    "Chọn"
                  ],
                  "Mặt"
                ]
              ],
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Trước"
                  ],
                  0
                ],
                [
                  [
                    "set",
                    "Trước",
                    [
                      "var",
                      "Chọn"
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
                    "wait",
                    0.5
                  ],
                  [
                    "either",
                    [
                      "=",
                      [
                        "item",
                        [
                          "var",
                          "Chọn"
                        ],
                        "Mặt"
                      ],
                      [
                        "item",
                        [
                          "var",
                          "Trước"
                        ],
                        "Mặt"
                      ]
                    ],
                    [
                      [
                        "replace",
                        [
                          "var",
                          "Chọn"
                        ],
                        1,
                        "Đã"
                      ],
                      [
                        "replace",
                        [
                          "var",
                          "Trước"
                        ],
                        1,
                        "Đã"
                      ],
                      [
                        "add",
                        "Cặp",
                        1
                      ]
                    ],
                    [
                      [
                        "add",
                        "Thừa",
                        1
                      ]
                    ]
                  ],
                  [
                    "set",
                    "Trước",
                    0
                  ],
                  [
                    "send",
                    "Úp"
                  ],
                  [
                    "set",
                    "Bận",
                    0
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Úp"
      ],
      [
        "either",
        [
          "=",
          [
            "item",
            [
              "+",
              1,
              [
                "round",
                [
                  "/",
                  [
                    "+",
                    [
                      "pos"
                    ],
                    175
                  ],
                  70
                ]
              ]
            ],
            "Đã"
          ],
          1
        ],
        [
          [
            "hide"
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
    "i",
    "Chọn",
    "Trước",
    "Cặp",
    "Thừa",
    "Bận"
  ],
  "lists": {
    "Mặt": [
      2,
      3,
      4,
      3,
      2,
      4
    ],
    "Đã": [
      0,
      0,
      0,
      0,
      0,
      0
    ]
  },
  "hiddenVars": [
    "i",
    "Chọn",
    "Trước",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        1,
        2,
        1,
        3,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "item",
          [
            "var",
            "Chọn"
          ],
          "Mặt"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cặp": 3,
    "Thừa": 0,
    "bookCount": 0,
    "bookCards": ""
  },
  "hint": "Kệ khác:Thay thứ tự sáu mã Mặt.",
  "positions": [
    [
      -170,
      -120
    ],
    [
      170,
      -120
    ],
    [
      -175,
      20
    ],
    [
      0,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100,
    100
  ],
  "layers": [
    3,
    3,
    4,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Sáu sách úp. Lật hai cuốn: phải cùng hình bìa và cùng tác giả mới dọn được cặp. Khác thì chờ xem rồi tự úp lại, Thừa tăng một lượt. Không bấm lại cuốn đang mở. Ba cặp đúng thì toàn kệ trống. Cờ xanh làm lại.",
    "call": "Dọn kệ và báo số lần lật thừa",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -175,
              20
            ],
            "name": "Sách"
          },
          {
            "point": [
              105,
              20
            ],
            "name": "Sách"
          },
          {
            "delay": 0.9
          },
          {
            "point": [
              -105,
              20
            ],
            "name": "Sách"
          },
          {
            "point": [
              35,
              20
            ],
            "name": "Sách"
          },
          {
            "delay": 0.9
          },
          {
            "point": [
              -35,
              20
            ],
            "name": "Sách"
          },
          {
            "point": [
              175,
              20
            ],
            "name": "Sách"
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "Cặp": 3,
          "Thừa": 0,
          "bookCount": 0,
          "bookCards": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -175,
              20
            ],
            "name": "Sách"
          },
          {
            "point": [
              -105,
              20
            ],
            "name": "Sách"
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "Cặp": 0,
          "Thừa": 1,
          "bookCount": 6,
          "bookCards": "-175:1,-105:1,-35:1,35:1,105:1,175:1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -175,
              20
            ],
            "name": "Sách"
          },
          {
            "point": [
              -175,
              20
            ],
            "name": "Sách"
          },
          {
            "point": [
              105,
              20
            ],
            "name": "Sách"
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "Cặp": 1,
          "Thừa": 0,
          "bookCount": 4,
          "bookCards": "-105:1,-35:1,35:1,175:1"
        }
      }
    ]
  },
  "varPositions": {
    "Cặp": [
      6,
      6
    ],
    "Thừa": [
      130,
      6
    ]
  },
  "printCompact": true
});
