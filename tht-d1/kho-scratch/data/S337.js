makeLesson("S337", {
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
        "Làn",
        1
      ],
      [
        "set",
        "Chặn",
        0
      ],
      [
        "set",
        "Đổi",
        0
      ],
      [
        "set",
        "Ngang",
        -80
      ],
      [
        "set",
        "Kế",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -80,
        -50
      ],
      [
        "say",
        "Đổi làn"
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
                "Làn"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Làn"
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
            "Kế",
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
            "either",
            [
              "=",
              [
                "var",
                "Kế"
              ],
              [
                "var",
                "Chặn"
              ]
            ],
            [
              [
                "say",
                "Vướng"
              ]
            ],
            [
              [
                "set",
                "Chặn",
                [
                  "var",
                  "Làn"
                ]
              ],
              [
                "set",
                "Làn",
                [
                  "var",
                  "Kế"
                ]
              ],
              [
                "add",
                "Đổi",
                1
              ],
              [
                "add",
                "Ngang",
                40
              ],
              [
                "go",
                [
                  "var",
                  "Ngang"
                ],
                [
                  "-",
                  [
                    "×",
                    [
                      "-",
                      [
                        "var",
                        "Làn"
                      ],
                      1
                    ],
                    50
                  ],
                  50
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
        "send",
        "Báo"
      ]
    ],
    [
      1,
      [
        "receive",
        "Báo"
      ],
      [
        "go",
        -140,
        [
          "-",
          [
            "×",
            [
              "-",
              [
                "var",
                "Chặn"
              ],
              1
            ],
            50
          ],
          50
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "join",
          "Đổi ",
          [
            "var",
            "Đổi"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        150,
        0
      ]
    ],
    [
      2,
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
      1,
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
        3,
        "Dãy"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -140,
        20
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Làn",
    "Chặn",
    "Đổi",
    "i",
    "Kế",
    "Ngang"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Kế"
  ],
  "bugs": [
    {
      "path": [
        2,
        3,
        2,
        1,
        3,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Chặn",
        [
          "var",
          "Kế"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Làn": 3,
    "Chặn": 2,
    "Đổi": 2,
    "Kế": 3,
    "Ngang": 0,
    "Khóa": 1,
    "x": 0,
    "y": 50,
    "startX": -80,
    "otherY": 0,
    "list": "2,1,3",
    "say": "Đổi 2"
  },
  "hint": "Chặn nhầm làn:Đổi làn cũ đang lưu thành làn vừa tới.",
  "positions": [
    [
      -80,
      -50
    ],
    [
      -140,
      20
    ],
    [
      150,
      96
    ],
    [
      150,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    28,
    28
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ, Rùa hoặc Vạch đích để xếp làn, rồi bấm Thỏ. Đồng hồ, Rùa, Vạch thì lần về làn cũ bị chặn và chỉ đổi được 2. Chỉ bấm Vạch thì đổi 1. Bấm Thỏ khi chưa chọn thì được nhắc.",
    "call": "Thỏ đếm số lần đổi làn thành công",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Làn": 3,
          "Chặn": 2,
          "Đổi": 2,
          "Kế": 3,
          "Ngang": 0,
          "Khóa": 1,
          "x": 0,
          "y": 50,
          "startX": -80,
          "otherY": 0,
          "list": "2,1,3",
          "say": "Đổi 2"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Làn": 3,
          "Chặn": 1,
          "Đổi": 1,
          "Kế": 3,
          "Ngang": -40,
          "Khóa": 1,
          "x": -40,
          "y": 50,
          "startX": -80,
          "otherY": -50,
          "list": "3",
          "say": "Đổi 1"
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
          "Làn": 1,
          "Chặn": 0,
          "Đổi": 0,
          "Kế": 0,
          "Ngang": -80,
          "Khóa": 0,
          "x": -80,
          "y": -50,
          "startX": -80,
          "otherY": 20,
          "list": "",
          "say": "Chưa chọn"
        }
      }
    ]
  },
  "printBreak": {
    "2": 2
  },
  "dense": true,
  "varPositions": {
    "Làn": [
      6,
      6
    ],
    "Chặn": [
      120,
      6
    ],
    "Đổi": [
      6,
      34
    ],
    "Ngang": [
      120,
      34
    ]
  }
});
