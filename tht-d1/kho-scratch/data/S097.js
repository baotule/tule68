makeLesson("S097", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Tháng",
        1
      ],
      [
        "set",
        "Đến",
        1
      ],
      [
        "set",
        "Chặng",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Mùa",
        ""
      ],
      [
        "wipe",
        "Dãy"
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
            "Tháng",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "Tháng"
                ],
                12
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -100,
        -110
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
            "Bận",
            1
          ],
          [
            "set",
            "Đến",
            [
              "var",
              "Tháng"
            ]
          ],
          [
            "set",
            "Chặng",
            0
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "send",
            "Xuất phát"
          ],
          [
            "repeat",
            4,
            [
              [
                "set",
                "Đến",
                [
                  "+",
                  1,
                  [
                    "mod",
                    [
                      "+",
                      [
                        "var",
                        "Đến"
                      ],
                      2
                    ],
                    12
                  ]
                ]
              ],
              [
                "set",
                "Mùa",
                [
                  "item",
                  [
                    "+",
                    1,
                    [
                      "math",
                      "floor",
                      [
                        "/",
                        [
                          "-",
                          [
                            "var",
                            "Đến"
                          ],
                          1
                        ],
                        3
                      ]
                    ]
                  ],
                  "MùaL"
                ]
              ],
              [
                "add",
                "Chặng",
                1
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
                    " - "
                  ],
                  [
                    "var",
                    "Mùa"
                  ]
                ],
                "Dãy"
              ],
              [
                "send",
                "Tới"
              ],
              [
                "wait",
                0.35
              ]
            ]
          ],
          [
            "set",
            "Bận",
            0
          ],
          [
            "send",
            "Hết"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Xuất phát"
      ],
      [
        "go",
        -100,
        -110
      ]
    ],
    [
      1,
      [
        "receive",
        "Tới"
      ],
      [
        "dx",
        45
      ]
    ],
    [
      0,
      [
        "receive",
        "Tới"
      ],
      [
        "wear",
        [
          "item",
          [
            "+",
            1,
            [
              "mod",
              [
                "math",
                "floor",
                [
                  "/",
                  [
                    "-",
                    [
                      "var",
                      "Đến"
                    ],
                    1
                  ],
                  3
                ]
              ],
              2
            ]
          ],
          "Áo"
        ]
      ],
      [
        "effect",
        "color",
        [
          "×",
          60,
          [
            "math",
            "floor",
            [
              "/",
              [
                "-",
                [
                  "var",
                  "Đến"
                ],
                1
              ],
              3
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Mùa"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Hết"
      ],
      [
        "say",
        [
          "join",
          "Đủ ",
          [
            "join",
            [
              "var",
              "Chặng"
            ],
            " chặng"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Tháng",
    "Đến",
    "Mùa",
    "Chặng",
    "Bận"
  ],
  "lists": {
    "Dãy": [],
    "MùaL": [
      "Xuân",
      "Hạ",
      "Thu",
      "Đông"
    ],
    "Áo": [
      "Một",
      "Hai"
    ]
  },
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        2,
        5,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Đến",
        [
          "+",
          1,
          [
            "mod",
            [
              "+",
              [
                "var",
                "Đến"
              ],
              1
            ],
            12
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tháng": 1,
    "Đến": 1,
    "Chặng": 4,
    "other": 80,
    "list": "4 - Hạ,7 - Thu,10 - Đông,1 - Xuân",
    "say": "Đủ 4 chặng"
  },
  "hint": "Đổi lịch:Thử mỗi chặng thêm 2 tháng, tăng số chặng.",
  "positions": [
    [
      -145,
      -40
    ],
    [
      -100,
      -110
    ],
    [
      0,
      100
    ],
    [
      170,
      -105
    ],
    [
      0,
      -15
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    25,
    30,
    26,
    70
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số chọn tháng xuất phát 1–12 (cờ xanh ở 1). Bấm Trạm nghỉ: thực hiện 4 chặng, mỗi chặng đến sau 3 tháng, vượt tháng 12 quay đầu năm. Xe tiến mỗi chặng; Bạn nhỏ đổi trang phục theo mùa và album lưu tháng/mùa đúng thứ tự. Rô-bốt báo tổng.",
    "call": "Album bốn mùa theo thứ tự hành trình",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Tháng": 1,
          "Đến": 1,
          "Chặng": 4,
          "other": 80,
          "list": "4 - Hạ,7 - Thu,10 - Đông,1 - Xuân",
          "say": "Đủ 4 chặng"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Tháng": 3,
          "Đến": 3,
          "Chặng": 4,
          "list": "6 - Hạ,9 - Thu,12 - Đông,3 - Xuân"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Tháng": 4,
          "Đến": 4,
          "Chặng": 4,
          "list": "7 - Thu,10 - Đông,1 - Xuân,4 - Hạ"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      325,
      12,
      145,
      152
    ]
  },
  "printCompact": true
});
