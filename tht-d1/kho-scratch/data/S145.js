makeLesson("S145", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Vị trí",
        1
      ],
      [
        "set",
        "Chọn",
        1
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Sai khác",
        0
      ],
      [
        "set",
        "Báo",
        "Xem hai lượt"
      ],
      [
        "wipe",
        "Đổi"
      ],
      [
        "wipe",
        "Dãy"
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
          "not",
          [
            "=",
            [
              "var",
              "Lượt"
            ],
            1
          ]
        ],
        [
          [
            "set",
            "Vị trí",
            [
              "+",
              [
                "mod",
                [
                  "var",
                  "Vị trí"
                ],
                4
              ],
              1
            ]
          ],
          [
            "set",
            "Lượt",
            0
          ],
          [
            "wipe",
            "Dãy"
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
          "not",
          [
            "=",
            [
              "var",
              "Lượt"
            ],
            1
          ]
        ],
        [
          [
            "set",
            "Chọn",
            [
              "+",
              [
                "mod",
                [
                  "var",
                  "Chọn"
                ],
                4
              ],
              1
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
          "not",
          [
            "=",
            [
              "var",
              "Lượt"
            ],
            1
          ]
        ],
        [
          [
            "set",
            "Lượt",
            1
          ],
          [
            "set",
            "i",
            0
          ],
          [
            "wipe",
            "Đổi"
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "repeat",
            4,
            [
              [
                "add",
                "i",
                1
              ],
              [
                "say",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Gốc"
                ]
              ],
              [
                "push",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Gốc"
                ],
                "Dãy"
              ],
              [
                "wait",
                0.25
              ],
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "i"
                  ],
                  [
                    "var",
                    "Vị trí"
                  ]
                ],
                [
                  [
                    "push",
                    "D",
                    "Đổi"
                  ]
                ],
                [
                  [
                    "push",
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "Gốc"
                    ],
                    "Đổi"
                  ]
                ]
              ]
            ]
          ],
          [
            "set",
            "i",
            0
          ],
          [
            "push",
            "---",
            "Dãy"
          ],
          [
            "repeat",
            4,
            [
              [
                "add",
                "i",
                1
              ],
              [
                "say",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Đổi"
                ]
              ],
              [
                "push",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Đổi"
                ],
                "Dãy"
              ],
              [
                "wait",
                0.25
              ]
            ]
          ],
          [
            "say",
            ""
          ],
          [
            "set",
            "Lượt",
            2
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
          "=",
          [
            "var",
            "Lượt"
          ],
          2
        ],
        [
          [
            "set",
            "Sai khác",
            0
          ],
          [
            "set",
            "i",
            0
          ],
          [
            "repeat",
            4,
            [
              [
                "add",
                "i",
                1
              ],
              [
                "if",
                [
                  "not",
                  [
                    "=",
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "Gốc"
                    ],
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "Đổi"
                    ]
                  ]
                ],
                [
                  [
                    "set",
                    "Sai khác",
                    [
                      "var",
                      "i"
                    ]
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
                "Chọn"
              ],
              [
                "var",
                "Sai khác"
              ]
            ],
            [
              [
                "set",
                "Báo",
                "Đúng"
              ]
            ],
            [
              [
                "set",
                "Báo",
                "Sai"
              ]
            ]
          ],
          [
            "send",
            "Kết quả"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Kết quả"
      ],
      [
        "say",
        [
          "join",
          [
            "join",
            [
              "var",
              "Báo"
            ],
            ": "
          ],
          [
            "var",
            "Sai khác"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Vị trí",
    "Chọn",
    "Lượt",
    "i",
    "Sai khác",
    "Báo"
  ],
  "lists": {
    "Gốc": [
      "A",
      "B",
      "A",
      "C"
    ],
    "Đổi": [],
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "Vị trí",
    "Sai khác",
    "Báo"
  ],
  "bugs": [
    {
      "path": [
        4,
        2,
        2,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Chọn"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lượt": 2,
    "Chọn": 2,
    "Sai khác": 2,
    "Báo": "Đúng",
    "list": "A,B,A,C,---,A,D,A,C"
  },
  "hint": "Dãy dài hơn:Thêm phần tử thứ 5 và cập nhật số vòng lặp.",
  "positions": [
    [
      -148,
      -35
    ],
    [
      150,
      5
    ],
    [
      65,
      85
    ],
    [
      170,
      -115
    ],
    [
      -60,
      85
    ]
  ],
  "upright": true,
  "sizes": [
    31,
    29,
    23,
    25,
    23
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Đồng hồ đổi chỗ sai 1..4. Bấm Nốt nhạc xem hai dãy 4 ký hiệu, lần lượt hiện từng ký hiệu. Dãy hai có đúng một chữ D thay thế. Thẻ số chọn vị trí khác, Cú xác nhận, Bạn nhỏ báo đúng/sai. Không cần loa.",
    "call": "Khoanh tiếng khác và phát cặp đối chiếu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 2.8
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Lượt": 2,
          "Chọn": 2,
          "Sai khác": 2,
          "Báo": "Đúng",
          "list": "A,B,A,C,---,A,D,A,C"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "delay": 2.8
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Lượt": 2,
          "Chọn": 1,
          "Sai khác": 2,
          "Báo": "Sai",
          "list": "A,B,A,C,---,A,D,A,C"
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
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 2.8
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Sai khác": 3,
          "Báo": "Đúng",
          "Chọn": 3,
          "list": "A,B,A,C,---,A,B,D,C"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Lượt": 0,
          "Sai khác": 0,
          "Báo": "Xem hai lượt"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      190,
      65,
      100,
      280
    ]
  },
  "printCompact": true
});
