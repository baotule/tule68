makeLesson("S493", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Mẫu",
        1
      ],
      [
        "set",
        "Bận",
        0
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
            "nextCostume"
          ],
          [
            "set",
            "Mẫu",
            [
              "costume",
              "number"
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
            "wipe",
            "Dãy"
          ],
          [
            "wipe",
            "Rảnh"
          ],
          [
            "wipe",
            "Lịch"
          ],
          [
            "set",
            "i",
            1
          ],
          [
            "repeat",
            4,
            [
              [
                "set",
                "Đến",
                [
                  "item",
                  [
                    "+",
                    [
                      "×",
                      4,
                      [
                        "-",
                        [
                          "var",
                          "Mẫu"
                        ],
                        1
                      ]
                    ],
                    [
                      "var",
                      "i"
                    ]
                  ],
                  "Giờ"
                ]
              ],
              [
                "set",
                "j",
                1
              ],
              [
                "until",
                [
                  "hoặc",
                  [
                    ">",
                    [
                      "var",
                      "j"
                    ],
                    [
                      "length",
                      "Rảnh"
                    ]
                  ],
                  [
                    "not",
                    [
                      ">",
                      [
                        "item",
                        [
                          "var",
                          "j"
                        ],
                        "Rảnh"
                      ],
                      [
                        "var",
                        "Đến"
                      ]
                    ]
                  ]
                ],
                [
                  [
                    "add",
                    "j",
                    1
                  ]
                ]
              ],
              [
                "if",
                [
                  ">",
                  [
                    "var",
                    "j"
                  ],
                  [
                    "length",
                    "Rảnh"
                  ]
                ],
                [
                  [
                    "push",
                    0,
                    "Rảnh"
                  ]
                ]
              ],
              [
                "set",
                "Dọn xong",
                [
                  "+",
                  [
                    "+",
                    [
                      "var",
                      "Đến"
                    ],
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "Dài"
                    ]
                  ],
                  2
                ]
              ],
              [
                "replace",
                [
                  "var",
                  "j"
                ],
                [
                  "var",
                  "Dọn xong"
                ],
                "Rảnh"
              ],
              [
                "push",
                [
                  "var",
                  "j"
                ],
                "Dãy"
              ],
              [
                "push",
                [
                  "join",
                  [
                    "join",
                    [
                      "var",
                      "Đến"
                    ],
                    ">"
                  ],
                  [
                    "var",
                    "Dọn xong"
                  ]
                ],
                "Lịch"
              ],
              [
                "send",
                "Đỗ"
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
            "Số bến",
            [
              "length",
              "Rảnh"
            ]
          ],
          [
            "say",
            [
              "join",
              "Cần ",
              [
                "var",
                "Số bến"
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
        "Đỗ"
      ],
      [
        "go",
        -180,
        -17
      ],
      [
        "glide",
        0.35,
        [
          "item",
          [
            "var",
            "j"
          ],
          "XX"
        ],
        -17
      ],
      [
        "wait",
        0.15
      ]
    ]
  ],
  "vars": [
    "Mẫu",
    "i",
    "j",
    "Đến",
    "Dọn xong",
    "Số bến",
    "Bận"
  ],
  "lists": {
    "Dãy": [],
    "Rảnh": [],
    "Lịch": [],
    "Giờ": [
      0,
      2,
      5,
      8,
      0,
      6,
      12,
      18,
      0,
      1,
      2,
      4
    ],
    "Dài": [
      4,
      3,
      2,
      3
    ],
    "XX": [
      -135,
      -45,
      45,
      135
    ]
  },
  "hiddenVars": [
    "i",
    "j",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        2,
        2,
        2,
        5,
        2,
        4
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Dọn xong",
        [
          "+",
          [
            "var",
            "Đến"
          ],
          [
            "item",
            [
              "var",
              "i"
            ],
            "Dài"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mẫu": 1,
    "Số bến": 3,
    "list": "1,2,3,1",
    "Đến": 8,
    "Dọn xong": 13,
    "other": -135,
    "say": "Cần 3"
  },
  "hint": "Dọn lâu:Thử tăng dọn lên 3 phút.",
  "positions": [
    [
      185,
      -125
    ],
    [
      -180,
      -17
    ],
    [
      0,
      -5
    ],
    [
      10,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    24,
    100,
    100
  ],
  "layers": [
    4,
    5,
    1,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn mẫu giờ xe đến: A=0,2,5,8; B=0,6,12,18; C=0,1,2,4. Xe phục vụ lần lượt 4,3,2,3 phút; bến bận thêm 2 phút dọn. Bấm Bạn: tìm bến đầu tiên đã rảnh đúng giờ, nếu chưa có thì mở bến mới. Xe tới từng bến; Dãy ghi số bến, Rảnh ghi giờ bến dùng lại, Lịch ghi đến→dọn xong.",
    "call": "Báo số bến tối thiểu và giờ dùng từng bến",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 3.3
          }
        ],
        "expect": {
          "Mẫu": 1,
          "Số bến": 3,
          "list": "1,2,3,1",
          "Đến": 8,
          "Dọn xong": 13,
          "other": -135,
          "say": "Cần 3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 3.3
          }
        ],
        "expect": {
          "Mẫu": 2,
          "Số bến": 1,
          "list": "1,1,1,1",
          "Đến": 18,
          "Dọn xong": 23,
          "other": -135,
          "say": "Cần 1"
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
            "actor": 0
          },
          {
            "delay": 3.3
          }
        ],
        "expect": {
          "Mẫu": 3,
          "Số bến": 4,
          "list": "1,2,3,4",
          "Đến": 4,
          "Dọn xong": 9,
          "other": 135,
          "say": "Cần 4"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      108,
      136
    ],
    "Rảnh": [
      365,
      6,
      110,
      136
    ],
    "Lịch": [
      6,
      225,
      145,
      130
    ]
  },
  "varPositions": {
    "Mẫu": [
      130,
      6
    ],
    "Đến": [
      130,
      34
    ],
    "Dọn xong": [
      240,
      34
    ],
    "Số bến": [
      240,
      6
    ]
  },
  "printCompact": true
});
