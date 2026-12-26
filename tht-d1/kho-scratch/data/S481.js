makeLesson("S481", {
  "scripts": [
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
        "Cần",
        2
      ],
      [
        "set",
        "Dài",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Bạn"
      ],
      [
        "say",
        "Tô lịch"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "push",
        1,
        "Dãy"
      ],
      [
        "push",
        1,
        "Bạn"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "push",
        0,
        "Dãy"
      ],
      [
        "push",
        0,
        "Bạn"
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
            "Chưa tô"
          ]
        ],
        [
          [
            "send",
            "Giao"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Giao"
      ],
      [
        "set",
        "Dài",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        [
          "length",
          "Dãy"
        ],
        [
          [
            "set",
            "Ô",
            [
              "+",
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Dãy"
              ],
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Bạn"
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Ô"
              ],
              2
            ],
            [
              [
                "add",
                "Dài",
                1
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Dài"
                  ],
                  [
                    "var",
                    "Cần"
                  ]
                ],
                [
                  [
                    "set",
                    "Giờ",
                    [
                      "+",
                      [
                        "-",
                        [
                          "var",
                          "i"
                        ],
                        [
                          "var",
                          "Cần"
                        ]
                      ],
                      1
                    ]
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Dài",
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
          ">",
          [
            "var",
            "Giờ"
          ],
          0
        ],
        [
          [
            "say",
            [
              "join",
              "Giờ ",
              [
                "var",
                "Giờ"
              ]
            ]
          ]
        ],
        [
          [
            "say",
            "Không gặp"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Cần",
    "Dài",
    "Giờ",
    "i",
    "Ô"
  ],
  "lists": {
    "Dãy": [],
    "Bạn": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Ô"
  ],
  "bugs": [
    {
      "path": [
        0,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Cần",
        3
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 0,
    "Cần": 2,
    "Dài": 2,
    "Giờ": 3,
    "list": "1,0,1,1",
    "say": "Giờ 3",
    "x": -40,
    "startX": -40
  },
  "hint": "Cần ba ô:Đổi độ dài cần từ 2 thành 3.",
  "positions": [
    [
      -40,
      0
    ],
    [
      100,
      50
    ],
    [
      20,
      -40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    45
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ cho giờ rảnh, bấm Sách cho giờ bận, rồi bấm Bạn nhỏ. Rảnh, bận, rảnh, rảnh thì gặp ở giờ 3. Bốn giờ rảnh thì gặp ở giờ 1. Chưa tô thì được nhắc.",
    "call": "Báo giờ chung sớm nhất đủ dài",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 0,
          "Cần": 2,
          "Dài": 2,
          "Giờ": 3,
          "list": "1,0,1,1",
          "say": "Giờ 3",
          "x": -40,
          "startX": -40
        }
      },
      {
        "kind": "clicks",
        "steps": [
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
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 0,
          "Cần": 2,
          "Dài": 4,
          "Giờ": 1,
          "list": "1,1,1,1",
          "say": "Giờ 1",
          "x": -40,
          "startX": -40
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
          "Cần": 2,
          "Dài": 0,
          "Giờ": 0,
          "list": "",
          "say": "Chưa tô",
          "x": -40,
          "startX": -40
        }
      }
    ]
  }
});
