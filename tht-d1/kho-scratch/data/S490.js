makeLesson("S490", {
  "scripts": [
    [
      0,
      [
        "receive",
        "Về"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "set",
        "Còn",
        1
      ],
      [
        "set",
        "Đi",
        0
      ],
      [
        "set",
        "Cô",
        0
      ],
      [
        "set",
        "Trước",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        [
          "length",
          "Lối"
        ],
        [
          [
            "set",
            "Ô",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Lối"
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Còn"
              ],
              1
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Ô"
                  ],
                  1
                ],
                [
                  [
                    "add",
                    "Đi",
                    1
                  ],
                  [
                    "push",
                    [
                      "var",
                      "Trước"
                    ],
                    "Dãy"
                  ],
                  [
                    "set",
                    "Trước",
                    [
                      "var",
                      "i"
                    ]
                  ]
                ],
                [
                  [
                    "set",
                    "Còn",
                    0
                  ],
                  [
                    "add",
                    "Cô",
                    1
                  ]
                ]
              ]
            ],
            [
              [
                "add",
                "Cô",
                1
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
        "go",
        [
          "-",
          [
            "×",
            [
              "var",
              "Đi"
            ],
            40
          ],
          80
        ],
        -20
      ],
      [
        "say",
        [
          "join",
          "Về ",
          [
            "var",
            "Đi"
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
        "Đi",
        0
      ],
      [
        "set",
        "Cô",
        0
      ],
      [
        "set",
        "Trước",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Lối"
      ],
      [
        "go",
        -80,
        -20
      ],
      [
        "say",
        "Đặt chốt"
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
            "Lối"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa đặt"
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
                "Về"
              ]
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
        "push",
        1,
        "Lối"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "push",
        0,
        "Lối"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        140,
        -50
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        20,
        20
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Còn",
    "Đi",
    "Cô",
    "i",
    "Ô",
    "Trước"
  ],
  "lists": {
    "Dãy": [],
    "Lối": []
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
        8,
        2,
        1,
        2,
        0,
        3,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Còn",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 1,
    "Còn": 0,
    "Đi": 2,
    "Cô": 3,
    "Trước": 2,
    "list": "0,1",
    "say": "Về 2",
    "x": 0,
    "startX": -80
  },
  "hint": "Chốt không cắt:Đổi đặt hết đường thành còn đi.",
  "positions": [
    [
      -80,
      -20
    ],
    [
      40,
      90
    ],
    [
      140,
      -50
    ],
    [
      20,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    40,
    70
  ],
  "layers": [
    4,
    3,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Mốc vàng cho ô mở, bấm Rô-bốt cho ô chặn, rồi bấm Xe nhỏ. Hai ô mở rồi một ô chặn thì xe về 2. Bốn ô mở thì xe về 4. Chưa đặt thì được nhắc.",
    "call": "Vẽ đường về hoặc chỉ vùng bị cô lập",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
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
            "actor": 3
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
          "Còn": 0,
          "Đi": 2,
          "Cô": 3,
          "Trước": 2,
          "list": "0,1",
          "say": "Về 2",
          "x": 0,
          "startX": -80
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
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
          "Còn": 1,
          "Đi": 4,
          "Cô": 0,
          "Trước": 4,
          "list": "0,1,2,3",
          "say": "Về 4",
          "x": 80,
          "startX": -80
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
          "Đi": 0,
          "Cô": 0,
          "Trước": 0,
          "list": "",
          "say": "Chưa đặt",
          "x": -80,
          "startX": -80
        }
      }
    ]
  }
});
