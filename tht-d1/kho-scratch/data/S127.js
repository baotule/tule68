makeLesson("S127", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn 2"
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
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn lại"
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        -125,
        10
      ],
      [
        "wear",
        "Một"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        0,
        10
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        125,
        10
      ],
      [
        "wear",
        "Ba"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        [
          "+",
          2,
          [
            "round",
            [
              "/",
              [
                "pos"
              ],
              125
            ]
          ]
        ]
      ],
      [
        "either",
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
            "wipe",
            "Dãy"
          ],
          [
            "set",
            "A",
            [
              "var",
              "Chọn"
            ]
          ],
          [
            "set",
            "Lượt",
            1
          ],
          [
            "push",
            [
              "var",
              "A"
            ],
            "Dãy"
          ]
        ],
        [
          [
            "if",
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
                  "A"
                ]
              ]
            ],
            [
              [
                "set",
                "B",
                [
                  "var",
                  "Chọn"
                ]
              ],
              [
                "set",
                "Lượt",
                2
              ],
              [
                "push",
                [
                  "var",
                  "B"
                ],
                "Dãy"
              ],
              [
                "either",
                [
                  "=",
                  [
                    "item",
                    [
                      "var",
                      "A"
                    ],
                    "Mức"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "B"
                    ],
                    "Mức"
                  ]
                ],
                [
                  [
                    "set",
                    "Báo",
                    "Cùng mức"
                  ]
                ],
                [
                  [
                    "set",
                    "Báo",
                    "Khác mức"
                  ]
                ]
              ],
              [
                "send",
                "Báo"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "var",
          "Báo"
        ]
      ]
    ]
  ],
  "vars": [
    "Lượt",
    "A",
    "B",
    "Chọn",
    "Báo"
  ],
  "lists": {
    "Mức": [
      2,
      2,
      3
    ],
    "Dài": [
      1,
      2,
      1
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Chọn",
    "A",
    "B"
  ],
  "bugs": [
    {
      "path": [
        3,
        3,
        3,
        0,
        2,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "item",
          [
            "var",
            "A"
          ],
          "Dài"
        ],
        [
          "item",
          [
            "var",
            "B"
          ],
          "Dài"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "A": 1,
    "B": 2,
    "Lượt": 2,
    "Báo": "Cùng mức",
    "list": "1,2"
  },
  "hint": "Thêm cặp:Thêm thẻ D mức 3 dài 2 ô và thử C-D.",
  "positions": [
    [
      -165,
      -95
    ],
    [
      155,
      -100
    ],
    [
      0,
      -115
    ],
    [
      -125,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    25,
    27,
    85
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba thẻ A, B, C: A mức 2 dài 1 ô, B mức 2 dài 2 ô, C mức 3 dài 1 ô. Bấm hai thẻ khác nhau, Bạn nhỏ chỉ ghép nếu cùng Mức, không xét độ dài. Bấm Thẻ số để làm lại; sau một cặp, bấm thêm thẻ sẽ bắt đầu cặp mới. Không cần loa.",
    "call": "Ghép được cặp cùng cao độ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -125,
              10
            ],
            "name": "Bộ thẻ mức"
          },
          {
            "point": [
              0,
              10
            ],
            "name": "Bộ thẻ mức"
          }
        ],
        "expect": {
          "A": 1,
          "B": 2,
          "Lượt": 2,
          "Báo": "Cùng mức",
          "list": "1,2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -125,
              10
            ],
            "name": "Bộ thẻ mức"
          },
          {
            "point": [
              125,
              10
            ],
            "name": "Bộ thẻ mức"
          }
        ],
        "expect": {
          "A": 1,
          "B": 3,
          "Lượt": 2,
          "Báo": "Khác mức",
          "list": "1,3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              10
            ],
            "name": "Bộ thẻ mức"
          },
          {
            "point": [
              0,
              10
            ],
            "name": "Bộ thẻ mức"
          }
        ],
        "expect": {
          "A": 2,
          "Lượt": 1,
          "list": "2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              10
            ],
            "name": "Bộ thẻ mức"
          },
          {
            "point": [
              -125,
              10
            ],
            "name": "Bộ thẻ mức"
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Lượt": 0,
          "Báo": "Chọn lại",
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      183,
      0,
      117,
      96
    ]
  },
  "printCompact": true
});
