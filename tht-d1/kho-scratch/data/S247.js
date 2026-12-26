makeLesson("S247", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Cỡ",
        6
      ],
      [
        "set",
        "Trống",
        6
      ],
      [
        "set",
        "Xe",
        0
      ],
      [
        "set",
        "Bận",
        0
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
            "Cỡ",
            [
              "+",
              6,
              [
                "mod",
                [
                  "-",
                  [
                    "var",
                    "Cỡ"
                  ],
                  4
                ],
                6
              ]
            ]
          ],
          [
            "set",
            "Trống",
            [
              "var",
              "Cỡ"
            ]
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
            "Xe",
            0
          ],
          [
            "set",
            "Trống",
            [
              "var",
              "Cỡ"
            ]
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "send",
            "Mới"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Mới"
      ],
      [
        "say",
        ""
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
            "Bận",
            1
          ],
          [
            "together",
            "Xếp"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Xếp"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Xe",
        0
      ],
      [
        "set",
        "Trống",
        [
          "var",
          "Cỡ"
        ]
      ],
      [
        "set",
        "Hàng",
        ""
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        5,
        [
          [
            "add",
            "i",
            1
          ],
          [
            "set",
            "Tổ",
            [
              "item",
              [
                "var",
                "i"
              ],
              "ToL"
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Tổ"
              ],
              [
                "var",
                "Trống"
              ]
            ],
            [
              [
                "send",
                "Rời"
              ],
              [
                "set",
                "Trống",
                [
                  "var",
                  "Cỡ"
                ]
              ],
              [
                "set",
                "Hàng",
                ""
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Hàng"
              ],
              ""
            ],
            [
              [
                "set",
                "Hàng",
                [
                  "var",
                  "Tổ"
                ]
              ]
            ],
            [
              [
                "set",
                "Hàng",
                [
                  "join",
                  [
                    "join",
                    [
                      "var",
                      "Hàng"
                    ],
                    "+"
                  ],
                  [
                    "var",
                    "Tổ"
                  ]
                ]
              ]
            ]
          ],
          [
            "add",
            "Trống",
            [
              "-",
              0,
              [
                "var",
                "Tổ"
              ]
            ]
          ],
          [
            "wait",
            0.12
          ]
        ]
      ],
      [
        "send",
        "Rời"
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "say",
        [
          "join",
          "Xe ",
          [
            "var",
            "Xe"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Rời"
      ],
      [
        "add",
        "Xe",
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
              "Hàng"
            ],
            " / "
          ],
          [
            "var",
            "Trống"
          ]
        ],
        "Dãy"
      ],
      [
        "go",
        -150,
        5
      ],
      [
        "glide",
        0.45,
        90,
        5
      ],
      [
        "glide",
        0.25,
        165,
        5
      ],
      [
        "go",
        -150,
        5
      ]
    ]
  ],
  "vars": [
    "Cỡ",
    "Trống",
    "Xe",
    "i",
    "Tổ",
    "Hàng",
    "Bận"
  ],
  "lists": {
    "Dãy": [],
    "ToL": [
      3,
      4,
      2,
      5,
      3
    ]
  },
  "hiddenVars": [
    "i",
    "Tổ",
    "Hàng",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        7,
        2,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "not",
        [
          "<",
          [
            "var",
            "Tổ"
          ],
          [
            "var",
            "Trống"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cỡ": 6,
    "Xe": 4,
    "Trống": 3,
    "Bận": 0,
    "list": "3 / 3,4+2 / 0,5 / 1,3 / 3",
    "say": "Xe 4"
  },
  "hint": "Đoàn khác:Thử dãy 2,3,4,2 và cỡ 6.",
  "positions": [
    [
      -150,
      5
    ],
    [
      -165,
      -125
    ],
    [
      160,
      -125
    ],
    [
      100,
      -20
    ],
    [
      0,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    29,
    27,
    26,
    64,
    75
  ],
  "layers": [
    3,
    4,
    5,
    1,
    6
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Các tổ đến theo thứ tự 3,4,2,5,3 bạn. Bấm Thẻ cỡ xe chọn 6, 8, 10 chỗ. Bấm Bạn nhỏ xếp lần lượt: nếu tổ kế không đủ chỗ thì xe hiện tại rời trạm, mở xe mới; không tách tổ, không đổi thứ tự. Dãy ghi số bạn từng tổ / chỗ trống. Rô-bốt xóa lượt khi không chạy.",
    "call": "Bảng chỗ trống trên từng xe",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 4.8
          }
        ],
        "expect": {
          "Cỡ": 6,
          "Xe": 4,
          "Trống": 3,
          "Bận": 0,
          "list": "3 / 3,4+2 / 0,5 / 1,3 / 3",
          "say": "Xe 4"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 1
          },
          {
            "delay": 4.2
          }
        ],
        "expect": {
          "Cỡ": 8,
          "Xe": 3,
          "Trống": 5,
          "list": "3+4 / 1,2+5 / 1,3 / 5"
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
            "actor": 1
          },
          {
            "delay": 3.5
          }
        ],
        "expect": {
          "Cỡ": 10,
          "Xe": 2,
          "Trống": 2,
          "list": "3+4+2 / 1,5+3 / 2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 4.8
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Xe": 0,
          "Trống": 6,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      295,
      5,
      178,
      150
    ]
  },
  "printCompact": true
});
