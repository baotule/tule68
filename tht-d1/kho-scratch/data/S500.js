makeLesson("S500", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      0,
      [
        "receive",
        "Mới"
      ],
      [
        "set",
        "Ô",
        0
      ],
      [
        "set",
        "Hàng",
        0
      ],
      [
        "set",
        "Cột",
        0
      ],
      [
        "set",
        "Đáp",
        ""
      ],
      [
        "set",
        "Kết quả",
        "Chọn ô"
      ],
      [
        "set",
        "Từ hàng",
        0
      ],
      [
        "set",
        "Từ cột",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "replace",
        1,
        13,
        "C"
      ],
      [
        "replace",
        2,
        14,
        "C"
      ],
      [
        "replace",
        3,
        18,
        "C"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Hàng",
        [
          "+",
          2,
          [
            "round",
            [
              "/",
              [
                "-",
                15,
                [
                  "my"
                ]
              ],
              60
            ]
          ]
        ]
      ],
      [
        "set",
        "Cột",
        [
          "+",
          2,
          [
            "round",
            [
              "/",
              [
                "mx"
              ],
              80
            ]
          ]
        ]
      ],
      [
        "set",
        "Ô",
        [
          "+",
          [
            "×",
            [
              "-",
              [
                "var",
                "Hàng"
              ],
              1
            ],
            3
          ],
          [
            "var",
            "Cột"
          ]
        ]
      ],
      [
        "send",
        "Che"
      ],
      [
        "send",
        "Kiểm"
      ]
    ],
    [
      6,
      [
        "receive",
        "Mới"
      ],
      [
        "hide"
      ]
    ],
    [
      6,
      [
        "receive",
        "Che"
      ],
      [
        "go",
        [
          "×",
          [
            "-",
            [
              "var",
              "Cột"
            ],
            2
          ],
          80
        ],
        [
          "-",
          15,
          [
            "×",
            [
              "-",
              [
                "var",
                "Hàng"
              ],
              2
            ],
            60
          ]
        ]
      ],
      [
        "show"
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
          ">",
          [
            "var",
            "Ô"
          ],
          0
        ],
        [
          [
            "send",
            "Kiểm"
          ]
        ]
      ]
    ],
    [
      5,
      [
        "click"
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Ô"
          ],
          0
        ],
        [
          [
            "replace",
            [
              "var",
              "Cột"
            ],
            [
              "+",
              [
                "item",
                [
                  "var",
                  "Cột"
                ],
                "C"
              ],
              1
            ],
            "C"
          ],
          [
            "send",
            "Kiểm"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Kiểm"
      ],
      [
        "set",
        "Từ hàng",
        [
          "item",
          [
            "var",
            "Hàng"
          ],
          "H"
        ]
      ],
      [
        "set",
        "Từ cột",
        [
          "item",
          [
            "var",
            "Cột"
          ],
          "C"
        ]
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        3,
        [
          [
            "set",
            "j",
            [
              "+",
              [
                "×",
                [
                  "-",
                  [
                    "var",
                    "Hàng"
                  ],
                  1
                ],
                3
              ],
              [
                "var",
                "i"
              ]
            ]
          ],
          [
            "if",
            [
              "not",
              [
                "=",
                [
                  "var",
                  "j"
                ],
                [
                  "var",
                  "Ô"
                ]
              ]
            ],
            [
              [
                "add",
                "Từ hàng",
                [
                  "×",
                  -1,
                  [
                    "item",
                    [
                      "var",
                      "j"
                    ],
                    "Bảng"
                  ]
                ]
              ]
            ]
          ],
          [
            "set",
            "j",
            [
              "+",
              [
                "×",
                [
                  "-",
                  [
                    "var",
                    "i"
                  ],
                  1
                ],
                3
              ],
              [
                "var",
                "Cột"
              ]
            ]
          ],
          [
            "if",
            [
              "not",
              [
                "=",
                [
                  "var",
                  "j"
                ],
                [
                  "var",
                  "Ô"
                ]
              ]
            ],
            [
              [
                "add",
                "Từ cột",
                [
                  "×",
                  -1,
                  [
                    "item",
                    [
                      "var",
                      "j"
                    ],
                    "Bảng"
                  ]
                ]
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Từ hàng"
          ],
          [
            "var",
            "Từ cột"
          ]
        ],
        [
          [
            "set",
            "Đáp",
            [
              "var",
              "Từ hàng"
            ]
          ],
          [
            "set",
            "Kết quả",
            "Khớp"
          ],
          [
            "push",
            [
              "var",
              "Đáp"
            ],
            "Dãy"
          ],
          [
            "say",
            [
              "join",
              "Điền ",
              [
                "var",
                "Đáp"
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "Đáp",
            ""
          ],
          [
            "set",
            "Kết quả",
            "Mâu thuẫn"
          ],
          [
            "say",
            [
              "join",
              "Hàng/cột lệch ",
              [
                "math",
                "abs",
                [
                  "-",
                  [
                    "var",
                    "Từ hàng"
                  ],
                  [
                    "var",
                    "Từ cột"
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Ô",
    "Hàng",
    "Cột",
    "Từ hàng",
    "Từ cột",
    "Đáp",
    "Kết quả",
    "i",
    "j",
    "Giá",
    "Bận"
  ],
  "lists": {
    "Bảng": [
      2,
      5,
      3,
      4,
      1,
      6,
      7,
      8,
      9
    ],
    "H": [
      10,
      11,
      24
    ],
    "C": [
      13,
      14,
      18
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "j",
    "Giá",
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        8,
        6,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Từ hàng"
        ],
        [
          "var",
          "Từ hàng"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ô": 5,
    "Hàng": 2,
    "Cột": 2,
    "Từ hàng": 1,
    "Từ cột": 2,
    "Đáp": "",
    "Kết quả": "Mâu thuẫn",
    "list": "1",
    "seventhVisible": 1,
    "seventhX": 0,
    "seventhY": 15
  },
  "hint": "Bảng khác:Đổi chín số và tính tổng mới.",
  "positions": [
    [
      -205,
      -137
    ],
    [
      194,
      -60
    ],
    [
      0,
      15
    ],
    [
      -130,
      -115
    ],
    [
      0,
      -115
    ],
    [
      130,
      -115
    ],
    [
      0,
      15
    ]
  ],
  "upright": true,
  "sizes": [
    18,
    21,
    100,
    100,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    1,
    4,
    4,
    4,
    5
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bảng 3×3 có tổng Hàng 10,11,24; tổng Cột 13,14,18. Bấm một ô để che số, thẻ dấu hỏi che số. Từ tổng hàng trừ hai số còn lại; từ tổng cột cũng trừ hai số. Chỉ điền khi hai kết quả bằng nhau. Nút LỖI tăng tổng cột đang xét một đơn vị để thử phát hiện mâu thuẫn; nút KIỂM tính lại, nút MỚI khôi phục. Dãy ghi số khuyết theo lượt.",
    "call": "Hộp hiện số khuyết hoặc chỉ hàng cột mâu thuẫn",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              15
            ],
            "name": "Bảng số"
          },
          {
            "actor": 5
          }
        ],
        "expect": {
          "Ô": 5,
          "Hàng": 2,
          "Cột": 2,
          "Từ hàng": 1,
          "Từ cột": 2,
          "Đáp": "",
          "Kết quả": "Mâu thuẫn",
          "list": "1",
          "seventhVisible": 1,
          "seventhX": 0,
          "seventhY": 15
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -80,
              75
            ],
            "name": "Bảng số"
          }
        ],
        "expect": {
          "Ô": 1,
          "Hàng": 1,
          "Cột": 1,
          "Từ hàng": 2,
          "Từ cột": 2,
          "Đáp": 2,
          "Kết quả": "Khớp",
          "list": "2",
          "seventhVisible": 1,
          "seventhX": -80,
          "seventhY": 75
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              80,
              -45
            ],
            "name": "Bảng số"
          },
          {
            "actor": 5
          },
          {
            "actor": 3
          },
          {
            "point": [
              80,
              -45
            ],
            "name": "Bảng số"
          }
        ],
        "expect": {
          "Ô": 9,
          "Hàng": 3,
          "Cột": 3,
          "Từ hàng": 9,
          "Từ cột": 9,
          "Đáp": 9,
          "Kết quả": "Khớp",
          "list": "9",
          "seventhVisible": 1,
          "seventhX": 80,
          "seventhY": -45
        }
      }
    ]
  },
  "visibleLists": {
    "H": [
      6,
      6,
      82,
      92
    ],
    "C": [
      392,
      6,
      82,
      92
    ],
    "Dãy": [
      374,
      110,
      100,
      95
    ]
  },
  "varPositions": {
    "Ô": [
      95,
      6
    ],
    "Hàng": [
      195,
      6
    ],
    "Cột": [
      290,
      6
    ],
    "Từ hàng": [
      95,
      34
    ],
    "Từ cột": [
      240,
      34
    ],
    "Đáp": [
      95,
      62
    ],
    "Kết quả": [
      240,
      62
    ]
  },
  "printCompact": true
});
