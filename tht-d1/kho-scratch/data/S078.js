makeLesson("S078", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Trang",
        1
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "set",
        "Thiếu",
        0
      ],
      [
        "set",
        "Báo",
        "Trang 1"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "push",
        1,
        "Dãy"
      ],
      [
        "push",
        2,
        "Dãy"
      ],
      [
        "push",
        4,
        "Dãy"
      ],
      [
        "push",
        5,
        "Dãy"
      ],
      [
        "wear",
        "Một"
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
          "và",
          [
            "=",
            [
              "var",
              "Thiếu"
            ],
            0
          ],
          [
            "<",
            [
              "var",
              "i"
            ],
            [
              "length",
              "Dãy"
            ]
          ]
        ],
        [
          [
            "either",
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
                "+",
                [
                  "var",
                  "Trang"
                ],
                1
              ]
            ],
            [
              [
                "add",
                "i",
                1
              ],
              [
                "set",
                "Trang",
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
                "set",
                "Báo",
                [
                  "join",
                  "Trang ",
                  [
                    "var",
                    "Trang"
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Thiếu",
                [
                  "+",
                  [
                    "var",
                    "Trang"
                  ],
                  1
                ]
              ],
              [
                "set",
                "Báo",
                [
                  "join",
                  "Thiếu ",
                  [
                    "var",
                    "Thiếu"
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Trang"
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
          ">",
          [
            "var",
            "Thiếu"
          ],
          0
        ],
        [
          [
            "insert",
            [
              "var",
              "Thiếu"
            ],
            [
              "+",
              1,
              [
                "var",
                "i"
              ]
            ],
            "Dãy"
          ],
          [
            "set",
            "Thiếu",
            0
          ],
          [
            "set",
            "Báo",
            "Đã chèn"
          ],
          [
            "send",
            "Trang"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Trang"
      ],
      [
        "wear",
        "Hai"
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
    "Trang",
    "i",
    "Thiếu",
    "Báo"
  ],
  "lists": {
    "Dãy": [
      1,
      2,
      4,
      5
    ]
  },
  "hiddenVars": [
    "i"
  ],
  "bugs": [
    {
      "path": [
        2,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "insert",
        [
          "var",
          "Thiếu"
        ],
        [
          "var",
          "i"
        ],
        "Dãy"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Trang": 3,
    "Thiếu": 0,
    "list": "1,2,3,4,5",
    "Báo": "Trang 3"
  },
  "hint": "Sách dài:Thử danh sách 1,2,3,5,6 và phát hiện thiếu 4.",
  "positions": [
    [
      -150,
      15
    ],
    [
      145,
      -65
    ],
    [
      0,
      -95
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    27,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Sách có 1,2,4,5. Bấm Bạn nhỏ lật từng trang, kiểm nếu trang kế không bằng trang trước +1 thì dừng và báo số thiếu. Bấm Cú để điền đoạn còn thiếu vào đúng vị trí, rồi lật hết. Cờ xanh phục hồi sách thiếu ban đầu.",
    "call": "Câu chuyện liền mạch trở lại",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trang": 3,
          "Thiếu": 0,
          "list": "1,2,3,4,5",
          "Báo": "Trang 3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trang": 2,
          "Thiếu": 3,
          "list": "1,2,4,5",
          "Báo": "Thiếu 3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trang": 2,
          "Thiếu": 0,
          "list": "1,2,4,5"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Trang": 5,
          "Thiếu": 0,
          "list": "1,2,3,4,5"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      320,
      10,
      145,
      170
    ]
  }
});
