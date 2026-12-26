makeLesson("S249", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "set",
        "Đầu",
        1
      ],
      [
        "set",
        "Cuối",
        12
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "send",
        "Xóa"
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
            "i",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "i"
                ],
                3
              ]
            ]
          ],
          [
            "set",
            "Đầu",
            [
              "item",
              [
                "var",
                "i"
              ],
              "DauL"
            ]
          ],
          [
            "set",
            "Cuối",
            [
              "item",
              [
                "var",
                "i"
              ],
              "CuoiL"
            ]
          ],
          [
            "send",
            "Xóa"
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
            "send",
            "Xóa"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Xóa"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Số đẹp",
        0
      ],
      [
        "set",
        "Trang",
        [
          "var",
          "Đầu"
        ]
      ],
      [
        "set",
        "Đảo",
        0
      ],
      [
        "say",
        ""
      ],
      [
        "send",
        "Khép"
      ]
    ],
    [
      2,
      [
        "receive",
        "Khép"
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
        "Mở"
      ],
      [
        "wear",
        "Hai"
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
            "Đếm"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đếm"
      ],
      [
        "send",
        "Xóa"
      ],
      [
        "repeat",
        [
          "+",
          [
            "-",
            [
              "var",
              "Cuối"
            ],
            [
              "var",
              "Đầu"
            ]
          ],
          1
        ],
        [
          [
            "set",
            "N",
            [
              "var",
              "Trang"
            ]
          ],
          [
            "set",
            "Đảo",
            0
          ],
          [
            "until",
            [
              "=",
              [
                "var",
                "N"
              ],
              0
            ],
            [
              [
                "set",
                "Đảo",
                [
                  "+",
                  [
                    "×",
                    10,
                    [
                      "var",
                      "Đảo"
                    ]
                  ],
                  [
                    "mod",
                    [
                      "var",
                      "N"
                    ],
                    10
                  ]
                ]
              ],
              [
                "set",
                "N",
                [
                  "/",
                  [
                    "-",
                    [
                      "var",
                      "N"
                    ],
                    [
                      "mod",
                      [
                        "var",
                        "N"
                      ],
                      10
                    ]
                  ],
                  10
                ]
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Đảo"
              ],
              [
                "var",
                "Trang"
              ]
            ],
            [
              [
                "push",
                [
                  "var",
                  "Trang"
                ],
                "Dãy"
              ],
              [
                "add",
                "Số đẹp",
                1
              ]
            ]
          ],
          [
            "add",
            "Trang",
            1
          ]
        ]
      ],
      [
        "add",
        "Trang",
        -1
      ],
      [
        "say",
        [
          "join",
          "Số đẹp: ",
          [
            "var",
            "Số đẹp"
          ]
        ]
      ],
      [
        "send",
        "Mở"
      ],
      [
        "set",
        "Bận",
        0
      ]
    ]
  ],
  "vars": [
    "Đầu",
    "Cuối",
    "Trang",
    "Đảo",
    "N",
    "Số đẹp",
    "i",
    "Bận"
  ],
  "lists": {
    "DauL": [
      1,
      90,
      100
    ],
    "CuoiL": [
      12,
      120,
      145
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "N",
    "i",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        7,
        3,
        2,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Đảo",
        [
          "+",
          [
            "var",
            "Đảo"
          ],
          [
            "mod",
            [
              "var",
              "N"
            ],
            10
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đầu": 90,
    "Cuối": 120,
    "Trang": 120,
    "Đảo": 21,
    "Số đẹp": 3,
    "list": "99,101,111",
    "thirdWear": 2
  },
  "hint": "Đoạn dài:Thử 950–1050 và tìm số trang đẹp qua biên 1000.",
  "positions": [
    [
      -155,
      -110
    ],
    [
      0,
      -125
    ],
    [
      65,
      -110
    ],
    [
      -125,
      75
    ],
    [
      115,
      90
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    27,
    70,
    100,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ Đoạn trang chọn 1–12, 90–120 hoặc 100–145. Bấm Bạn nhỏ: mỗi trang tách chữ số cuối bằng chia dư 10, ghép dần vào Đảo, bỏ chữ số cuối khỏi N. Nếu Đảo=Trang thì ghi vào Dãy. Cú báo số trang đẹp, Sách mở. Xóa bằng nút Xóa để làm lại.",
    "call": "Liệt kê trang đọc xuôi ngược như nhau",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Đầu": 90,
          "Cuối": 120,
          "Trang": 120,
          "Đảo": 21,
          "Số đẹp": 3,
          "list": "99,101,111",
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Đầu": 1,
          "Cuối": 12,
          "Trang": 12,
          "Đảo": 21,
          "Số đẹp": 10,
          "list": "1,2,3,4,5,6,7,8,9,11"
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
            "actor": 1
          },
          {
            "delay": 4
          }
        ],
        "expect": {
          "Đầu": 100,
          "Cuối": 145,
          "Trang": 145,
          "Đảo": 541,
          "Số đẹp": 5,
          "list": "101,111,121,131,141"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "delay": 3
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Số đẹp": 0,
          "list": "",
          "Trang": 90,
          "Đảo": 0,
          "thirdWear": 1
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      333,
      115,
      135,
      165
    ]
  },
  "varPositions": {
    "Đầu": [
      6,
      6
    ],
    "Cuối": [
      6,
      34
    ],
    "Trang": [
      145,
      6
    ],
    "Đảo": [
      145,
      34
    ],
    "Số đẹp": [
      6,
      62
    ]
  },
  "printCompact": true
});
