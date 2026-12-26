makeLesson("S486", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "wipe",
        "ĐiểmL"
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
            "push",
            1,
            "ĐiểmL"
          ]
        ]
      ],
      [
        "go",
        -150,
        -10
      ],
      [
        "wear",
        "Một"
      ],
      [
        "repeat",
        3,
        [
          [
            "clone",
            "_myself_"
          ],
          [
            "dx",
            100
          ],
          [
            "wear",
            [
              "item",
              [
                "+",
                1,
                [
                  "costume",
                  "number"
                ]
              ],
              "Áo"
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "i",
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
                150
              ],
              100
            ]
          ]
        ]
      ],
      [
        "replace",
        [
          "var",
          "i"
        ],
        [
          "+",
          1,
          [
            "mod",
            [
              "item",
              [
                "var",
                "i"
              ],
              "ĐiểmL"
            ],
            4
          ]
        ],
        "ĐiểmL"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Mức",
        4
      ],
      [
        "set",
        "Đã",
        0
      ],
      [
        "repeat",
        4,
        [
          [
            "set",
            "Hạng",
            [
              "+",
              [
                "var",
                "Đã"
              ],
              1
            ]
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
                  "=",
                  [
                    "item",
                    [
                      "var",
                      "i"
                    ],
                    "ĐiểmL"
                  ],
                  [
                    "var",
                    "Mức"
                  ]
                ],
                [
                  [
                    "push",
                    [
                      "join",
                      [
                        "join",
                        [
                          "var",
                          "Hạng"
                        ],
                        ":"
                      ],
                      [
                        "item",
                        [
                          "var",
                          "i"
                        ],
                        "Tên"
                      ]
                    ],
                    "Dãy"
                  ],
                  [
                    "add",
                    "Đã",
                    1
                  ]
                ]
              ]
            ]
          ],
          [
            "add",
            "Mức",
            -1
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "i",
    "Hạng",
    "Đã",
    "Mức"
  ],
  "lists": {
    "ĐiểmL": [],
    "Dãy": [],
    "Tên": [
      "A",
      "B",
      "C",
      "D"
    ],
    "Áo": [
      "Một",
      "Hai",
      "Ba",
      "Bốn"
    ]
  },
  "hiddenVars": [
    "i",
    "Mức",
    "Đã"
  ],
  "bugs": [
    {
      "path": [
        2,
        5,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Hạng",
        [
          "-",
          5,
          [
            "var",
            "Mức"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "list": "1:A,2:B,2:C,4:D",
    "scoreList": "3,2,2,1",
    "rankCards": "-150:1,-50:2,50:3,150:4"
  },
  "hint": "Thử đồng hạng đầu:Cho A/B cùng 4 rồi xem hạng tiếp theo.",
  "positions": [
    [
      -165,
      -100
    ],
    [
      165,
      -100
    ],
    [
      0,
      -125
    ],
    [
      -150,
      -10
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    26,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bốn thẻ A/B/C/D bắt đầu 1 điểm, bấm thẻ tăng đến 4 rồi về 1. Bấm Thẻ số xếp hạng: duyệt mức điểm từ 4 xuống 1, các bạn bằng điểm cùng hạng, hạng kế tiếp bằng số đã xếp cộng 1. Dãy ghi hạng và tên theo điểm giảm dần.",
    "call": "Bảng xếp hạng dạng 1, 2, 2, 4",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -150,
              -10
            ],
            "name": "Bộ thẻ hạng"
          },
          {
            "point": [
              -150,
              -10
            ],
            "name": "Bộ thẻ hạng"
          },
          {
            "point": [
              -50,
              -10
            ],
            "name": "Bộ thẻ hạng"
          },
          {
            "point": [
              50,
              -10
            ],
            "name": "Bộ thẻ hạng"
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "list": "1:A,2:B,2:C,4:D",
          "scoreList": "3,2,2,1",
          "rankCards": "-150:1,-50:2,50:3,150:4"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "list": "1:A,1:B,1:C,1:D",
          "scoreList": "1,1,1,1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              150,
              -10
            ],
            "name": "Bộ thẻ hạng"
          },
          {
            "point": [
              150,
              -10
            ],
            "name": "Bộ thẻ hạng"
          },
          {
            "point": [
              -50,
              -10
            ],
            "name": "Bộ thẻ hạng"
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "list": "1:D,2:B,3:A,3:C",
          "scoreList": "1,2,1,3"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      325,
      5,
      145,
      145
    ],
    "ĐiểmL": [
      5,
      5,
      120,
      145
    ]
  },
  "printCompact": true
});
