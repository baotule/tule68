makeLesson("S250", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mẫu chọn",
        1
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Kết luận",
        "Chờ"
      ],
      [
        "set",
        "Tiếp",
        "?"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Mẫu chọn",
        1
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Mẫu chọn",
        2
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Mẫu chọn",
        3
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "wipe",
        "Dãy"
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
            "either",
            [
              "=",
              [
                "var",
                "Mẫu chọn"
              ],
              1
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
                  "A"
                ],
                "Dãy"
              ]
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Mẫu chọn"
                  ],
                  2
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
                      "B"
                    ],
                    "Dãy"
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
                      "C"
                    ],
                    "Dãy"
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
        "set",
        "Chênh",
        [
          "-",
          [
            "item",
            2,
            "Dãy"
          ],
          [
            "item",
            1,
            "Dãy"
          ]
        ]
      ],
      [
        "set",
        "Tỉ số",
        [
          "/",
          [
            "item",
            2,
            "Dãy"
          ],
          [
            "item",
            1,
            "Dãy"
          ]
        ]
      ],
      [
        "set",
        "Cộng?",
        1
      ],
      [
        "set",
        "Nhân?",
        1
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
            "if",
            [
              "not",
              [
                "=",
                [
                  "-",
                  [
                    "item",
                    [
                      "+",
                      [
                        "var",
                        "i"
                      ],
                      1
                    ],
                    "Dãy"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "Dãy"
                  ]
                ],
                [
                  "var",
                  "Chênh"
                ]
              ]
            ],
            [
              [
                "set",
                "Cộng?",
                0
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
                  "item",
                  [
                    "+",
                    [
                      "var",
                      "i"
                    ],
                    1
                  ],
                  "Dãy"
                ],
                [
                  "×",
                  [
                    "var",
                    "Tỉ số"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "Dãy"
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Nhân?",
                0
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
            "Cộng?"
          ],
          1
        ],
        [
          [
            "set",
            "Kết luận",
            "Cộng"
          ],
          [
            "set",
            "Tiếp",
            [
              "+",
              [
                "item",
                4,
                "Dãy"
              ],
              [
                "var",
                "Chênh"
              ]
            ]
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Nhân?"
              ],
              1
            ],
            [
              [
                "set",
                "Kết luận",
                "Nhân"
              ],
              [
                "set",
                "Tiếp",
                [
                  "×",
                  [
                    "item",
                    4,
                    "Dãy"
                  ],
                  [
                    "var",
                    "Tỉ số"
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Kết luận",
                "Chưa rõ"
              ],
              [
                "set",
                "Tiếp",
                "?"
              ]
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Kết luận"
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "say",
        [
          "join",
          "Số tiếp: ",
          [
            "var",
            "Tiếp"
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
        "say",
        "Kiểm hết ba cặp!"
      ]
    ]
  ],
  "vars": [
    "Mẫu chọn",
    "Cộng?",
    "Nhân?",
    "Chênh",
    "Tỉ số",
    "i",
    "Kết luận",
    "Tiếp"
  ],
  "lists": {
    "A": [
      2,
      5,
      8,
      11
    ],
    "B": [
      2,
      4,
      8,
      16
    ],
    "C": [
      3,
      6,
      10,
      18
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "Chênh",
    "Tỉ số"
  ],
  "bugs": [
    {
      "path": [
        4,
        10
      ],
      "kind": "variable",
      "wrong": [
        "repeat",
        0,
        [
          [
            "if",
            [
              "not",
              [
                "=",
                [
                  "-",
                  [
                    "item",
                    [
                      "+",
                      [
                        "var",
                        "i"
                      ],
                      1
                    ],
                    "Dãy"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "Dãy"
                  ]
                ],
                [
                  "var",
                  "Chênh"
                ]
              ]
            ],
            [
              [
                "set",
                "Cộng?",
                0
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
                  "item",
                  [
                    "+",
                    [
                      "var",
                      "i"
                    ],
                    1
                  ],
                  "Dãy"
                ],
                [
                  "×",
                  [
                    "var",
                    "Tỉ số"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "Dãy"
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Nhân?",
                0
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mẫu chọn": 3,
    "Cộng?": 0,
    "Nhân?": 0,
    "Kết luận": "Chưa rõ",
    "Tiếp": "?",
    "list": "3,6,10,18",
    "say": "Số tiếp: ?"
  },
  "hint": "Dãy giảm:Thêm dãy 20,16,12,8 và kiểm số tiếp.",
  "positions": [
    [
      -130,
      -105
    ],
    [
      175,
      -125
    ],
    [
      -130,
      0
    ],
    [
      0,
      0
    ],
    [
      130,
      0
    ],
    [
      0,
      -92
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    28,
    100,
    100,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chọn một trong ba bảng A/B/C. Rô-bốt chép dãy, kiểm hiệu và tỉ số của mọi cặp liền nhau. Nếu toàn bộ hiệu giống nhau, dự đoán cộng; nếu toàn bộ tỉ số giống nhau, dự đoán nhân. Nếu không, yêu cầu thêm số. Thẻ số đọc dự đoán.",
    "call": "Giải thích quy luật phù hợp hoặc xin thêm số",
    "alt": 4,
    "gestures": [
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
            "actor": 1
          }
        ],
        "expect": {
          "Mẫu chọn": 3,
          "Cộng?": 0,
          "Nhân?": 0,
          "Kết luận": "Chưa rõ",
          "Tiếp": "?",
          "list": "3,6,10,18",
          "say": "Số tiếp: ?"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Cộng?": 1,
          "Nhân?": 0,
          "Kết luận": "Cộng",
          "Tiếp": 14,
          "list": "2,5,8,11"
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
            "actor": 1
          }
        ],
        "expect": {
          "Cộng?": 0,
          "Nhân?": 1,
          "Kết luận": "Nhân",
          "Tiếp": 32,
          "list": "2,4,8,16"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      120,
      138
    ]
  },
  "varPositions": {
    "Mẫu chọn": [
      150,
      6
    ],
    "Cộng?": [
      150,
      34
    ],
    "Nhân?": [
      255,
      34
    ],
    "Kết luận": [
      150,
      62
    ],
    "Tiếp": [
      330,
      6
    ]
  },
  "printCompact": true
});
