makeLesson("S433", {
  "scripts": [
    [
      0,
      [
        "receive",
        "Thùng"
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
            "either",
            [
              ">",
              [
                "var",
                "i"
              ],
              [
                "length",
                "Dãy"
              ]
            ],
            [
              [
                "add",
                "i",
                0
              ]
            ],
            [
              [
                "set",
                "Vỏ",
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
                "add",
                "i",
                1
              ],
              [
                "set",
                "Ruột",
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
                "add",
                "i",
                1
              ],
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Vỏ"
                  ],
                  1
                ],
                [
                  [
                    "add",
                    "Giấy",
                    1
                  ]
                ],
                [
                  [
                    "add",
                    "Bình",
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
                    "Ruột"
                  ],
                  3
                ],
                [
                  [
                    "add",
                    "Quả",
                    1
                  ]
                ],
                [
                  [
                    "either",
                    [
                      "=",
                      [
                        "var",
                        "Ruột"
                      ],
                      1
                    ],
                    [
                      [
                        "add",
                        "Giấy",
                        1
                      ]
                    ],
                    [
                      [
                        "add",
                        "Bình",
                        1
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "set",
        "Số",
        [
          "+",
          [
            "+",
            [
              "var",
              "Giấy"
            ],
            [
              "var",
              "Bình"
            ]
          ],
          [
            "var",
            "Quả"
          ]
        ]
      ],
      [
        "send",
        "Hiện"
      ],
      [
        "say",
        [
          "join",
          "Giấy ",
          [
            "var",
            "Giấy"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Giấy",
        0
      ],
      [
        "set",
        "Bình",
        0
      ],
      [
        "set",
        "Quả",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "say",
        "Chọn thùng"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "length",
            "Dãy"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chọn"
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "set",
                "Khóa",
                1
              ],
              [
                "send",
                "Thùng"
              ]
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
        "push",
        1,
        "Dãy"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "push",
        2,
        "Dãy"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "push",
        3,
        "Dãy"
      ]
    ],
    [
      1,
      [
        "receive",
        "Hiện"
      ],
      [
        "set",
        "Số",
        [
          "var",
          "Số"
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -120,
        20
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        0,
        30
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "go",
        120,
        -40
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Giấy",
    "Bình",
    "Quả",
    "i",
    "Vỏ",
    "Ruột",
    "Số"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Vỏ",
    "Ruột"
  ],
  "bugs": [
    {
      "path": [
        0,
        3,
        2,
        0,
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Ruột",
        [
          "var",
          "Vỏ"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 1,
    "Giấy": 2,
    "Bình": 2,
    "Quả": 2,
    "Số": 6,
    "list": "1,3,2,3,1,2",
    "say": "Giấy 2",
    "x": -30,
    "startX": -30
  },
  "hint": "Ruột thành vỏ:Đổi phần ruột thành chính phần vỏ.",
  "positions": [
    [
      -30,
      -20
    ],
    [
      110,
      40
    ],
    [
      -120,
      20
    ],
    [
      0,
      30
    ],
    [
      120,
      -40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    40,
    45,
    40
  ],
  "layers": [
    5,
    4,
    2,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Giấy, Quả hoặc Bình để xếp từng phần. Giấy rồi quả, bình rồi quả, giấy rồi bình thì mỗi thùng được 2. Chỉ giấy rồi quả thì giấy 1 và quả 1. Bấm Bạn nhỏ khi chưa chọn thì được nhắc.",
    "call": "Hiện số phần đúng trong mỗi thùng",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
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
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Giấy": 2,
          "Bình": 2,
          "Quả": 2,
          "Số": 6,
          "list": "1,3,2,3,1,2",
          "say": "Giấy 2",
          "x": -30,
          "startX": -30
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Giấy": 1,
          "Bình": 0,
          "Quả": 1,
          "Số": 2,
          "list": "1,3",
          "say": "Giấy 1",
          "x": -30,
          "startX": -30
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 0,
          "Giấy": 0,
          "Bình": 0,
          "Quả": 0,
          "Số": 0,
          "list": "",
          "say": "Chưa chọn",
          "x": -30,
          "startX": -30
        }
      }
    ]
  },
  "dense": true
});
