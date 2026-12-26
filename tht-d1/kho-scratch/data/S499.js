makeLesson("S499", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Trạm",
        1
      ],
      [
        "set",
        "Mức",
        4
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "TB",
        "Chưa đủ"
      ],
      [
        "set",
        "Đầu",
        0
      ],
      [
        "set",
        "Hết",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Ba"
      ],
      [
        "repeat",
        6,
        [
          [
            "push",
            0,
            "Ba"
          ]
        ]
      ],
      [
        "wipe",
        "Đếm"
      ],
      [
        "wipe",
        "Vượt"
      ],
      [
        "wipe",
        "Báo"
      ],
      [
        "repeat",
        2,
        [
          [
            "push",
            0,
            "Đếm"
          ],
          [
            "push",
            0,
            "Vượt"
          ],
          [
            "push",
            0,
            "Báo"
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
        "set",
        "Trạm",
        [
          "-",
          3,
          [
            "var",
            "Trạm"
          ]
        ]
      ],
      [
        "set",
        "TB",
        "Đo tiếp"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Mức",
        [
          "+",
          4,
          [
            "mod",
            [
              "var",
              "Mức"
            ],
            12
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
        "add",
        "Giờ",
        1
      ],
      [
        "set",
        "Nền",
        [
          "×",
          3,
          [
            "-",
            [
              "var",
              "Trạm"
            ],
            1
          ]
        ]
      ],
      [
        "set",
        "Lần",
        [
          "+",
          [
            "item",
            [
              "var",
              "Trạm"
            ],
            "Đếm"
          ],
          1
        ]
      ],
      [
        "replace",
        [
          "var",
          "Trạm"
        ],
        [
          "var",
          "Lần"
        ],
        "Đếm"
      ],
      [
        "replace",
        [
          "+",
          [
            "var",
            "Nền"
          ],
          1
        ],
        [
          "item",
          [
            "+",
            [
              "var",
              "Nền"
            ],
            2
          ],
          "Ba"
        ],
        "Ba"
      ],
      [
        "replace",
        [
          "+",
          [
            "var",
            "Nền"
          ],
          2
        ],
        [
          "item",
          [
            "+",
            [
              "var",
              "Nền"
            ],
            3
          ],
          "Ba"
        ],
        "Ba"
      ],
      [
        "replace",
        [
          "+",
          [
            "var",
            "Nền"
          ],
          3
        ],
        [
          "var",
          "Mức"
        ],
        "Ba"
      ],
      [
        "set",
        "Cao",
        [
          "item",
          [
            "var",
            "Trạm"
          ],
          "Vượt"
        ]
      ],
      [
        "set",
        "Cũ",
        [
          "item",
          [
            "var",
            "Trạm"
          ],
          "Báo"
        ]
      ],
      [
        "set",
        "TB",
        "Chưa đủ"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Lần"
          ],
          2
        ],
        [
          [
            "set",
            "TB",
            [
              "/",
              [
                "+",
                [
                  "+",
                  [
                    "item",
                    [
                      "+",
                      [
                        "var",
                        "Nền"
                      ],
                      1
                    ],
                    "Ba"
                  ],
                  [
                    "item",
                    [
                      "+",
                      [
                        "var",
                        "Nền"
                      ],
                      2
                    ],
                    "Ba"
                  ]
                ],
                [
                  "item",
                  [
                    "+",
                    [
                      "var",
                      "Nền"
                    ],
                    3
                  ],
                  "Ba"
                ]
              ],
              3
            ]
          ],
          [
            "either",
            [
              ">",
              [
                "var",
                "TB"
              ],
              8
            ],
            [
              [
                "add",
                "Cao",
                1
              ],
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "Cao"
                  ],
                  1
                ],
                [
                  [
                    "if",
                    [
                      "=",
                      [
                        "var",
                        "Cũ"
                      ],
                      0
                    ],
                    [
                      [
                        "replace",
                        [
                          "var",
                          "Trạm"
                        ],
                        1,
                        "Báo"
                      ],
                      [
                        "if",
                        [
                          "=",
                          [
                            "var",
                            "Đầu"
                          ],
                          0
                        ],
                        [
                          [
                            "set",
                            "Đầu",
                            [
                              "var",
                              "Trạm"
                            ]
                          ]
                        ]
                      ],
                      [
                        "push",
                        [
                          "join",
                          [
                            "join",
                            "Báo ",
                            [
                              "var",
                              "Trạm"
                            ]
                          ],
                          [
                            "join",
                            " @ ",
                            [
                              "var",
                              "Giờ"
                            ]
                          ]
                        ],
                        "Dãy"
                      ]
                    ]
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Cao",
                0
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Cũ"
                  ],
                  1
                ],
                [
                  [
                    "replace",
                    [
                      "var",
                      "Trạm"
                    ],
                    0,
                    "Báo"
                  ],
                  [
                    "set",
                    "Hết",
                    [
                      "var",
                      "Giờ"
                    ]
                  ],
                  [
                    "push",
                    [
                      "join",
                      [
                        "join",
                        "Hết ",
                        [
                          "var",
                          "Trạm"
                        ]
                      ],
                      [
                        "join",
                        " @ ",
                        [
                          "var",
                          "Giờ"
                        ]
                      ]
                    ],
                    "Dãy"
                  ]
                ]
              ]
            ]
          ],
          [
            "replace",
            [
              "var",
              "Trạm"
            ],
            [
              "var",
              "Cao"
            ],
            "Vượt"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Trạm",
    "Mức",
    "Giờ",
    "TB",
    "Đầu",
    "Hết",
    "Lần",
    "i",
    "Cao",
    "Cũ",
    "Đang",
    "Nền"
  ],
  "lists": {
    "Ba": [
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "Đếm": [
      0,
      0
    ],
    "Vượt": [
      0,
      0
    ],
    "Báo": [
      0,
      0
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Lần",
    "i",
    "Cao",
    "Cũ",
    "Đang",
    "Nền"
  ],
  "bugs": [
    {
      "path": [
        3,
        12,
        2,
        1,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "var",
          "Cao"
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 6,
    "Trạm": 1,
    "Đầu": 1,
    "Hết": 6,
    "TB": 6.666666666666667,
    "list": "Báo 1 @ 4,Hết 1 @ 6"
  },
  "hint": "Đổi mức nguy hiểm:Thử ngưỡng TB 9.",
  "positions": [
    [
      -10,
      -120
    ],
    [
      155,
      -115
    ],
    [
      155,
      100
    ],
    [
      0,
      100
    ],
    [
      100,
      -35
    ]
  ],
  "upright": true,
  "sizes": [
    34,
    32,
    30,
    30,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thuyền chọn trạm 1 hoặc 2. Bấm Ngọc đổi mức đo 4,8,12. Bấm Phao ghi mẫu mới vào đúng trạm và sang giờ kế tiếp. Mỗi trạm giữ ba lần đo mới nhất; đủ ba mới tính TB. Hai TB liên tiếp vượt 8 thì báo. Xem ô Đầu để biết trạm báo sớm nhất và ô Hết để biết giờ hết cảnh báo khi TB không vượt 8.",
    "call": "Ghi trạm báo đầu tiên và giờ hết cảnh báo",
    "alt": 4,
    "gestures": [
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
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Giờ": 6,
          "Trạm": 1,
          "Đầu": 1,
          "Hết": 6,
          "TB": 6.666666666666667,
          "list": "Báo 1 @ 4,Hết 1 @ 6"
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
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Giờ": 7,
          "Trạm": 2,
          "Đầu": 2,
          "Hết": 0,
          "TB": 12,
          "list": "Báo 2 @ 7"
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
            "actor": 4
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Giờ": 3,
          "Đầu": 0,
          "Hết": 0,
          "TB": 12,
          "list": ""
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
            "actor": 4
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Giờ": 4,
          "Đầu": 0,
          "Hết": 0,
          "TB": 4,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      180,
      160,
      160
    ]
  },
  "printCompact": true
});
