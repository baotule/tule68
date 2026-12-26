makeLesson("S393", {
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
        "Tầng",
        0
      ],
      [
        "set",
        "Mốc",
        0
      ],
      [
        "set",
        "Cứu2",
        0
      ],
      [
        "set",
        "Cứu4",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "wipe",
        "Lượt"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "go",
        -40,
        -20
      ],
      [
        "say",
        "Chọn tầng"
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
            "Lượt"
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
                "Leo"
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
        "Leo"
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
          "Lượt"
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
              "Lượt"
            ]
          ],
          [
            "send",
            "Bước"
          ],
          [
            "go",
            [
              "-",
              [
                "×",
                [
                  "var",
                  "Tầng"
                ],
                24
              ],
              40
            ],
            -20
          ],
          [
            "push",
            [
              "var",
              "Tầng"
            ],
            "Dãy"
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Tầng"
          ],
          4
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ]
      ],
      [
        "send",
        "Ghi"
      ]
    ],
    [
      0,
      [
        "receive",
        "Bước"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Kế"
          ],
          1
        ],
        [
          [
            "add",
            "Tầng",
            1
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Tầng"
              ],
              2
            ],
            [
              [
                "set",
                "Mốc",
                2
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Tầng"
              ],
              4
            ],
            [
              [
                "set",
                "Mốc",
                4
              ]
            ]
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Mốc"
              ],
              2
            ],
            [
              [
                "add",
                "Cứu2",
                1
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Mốc"
              ],
              4
            ],
            [
              [
                "add",
                "Cứu4",
                1
              ]
            ]
          ],
          [
            "set",
            "Tầng",
            [
              "var",
              "Mốc"
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Ghi"
      ],
      [
        "set",
        "Số",
        [
          "+",
          [
            "var",
            "Cứu2"
          ],
          [
            "var",
            "Cứu4"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Ghi"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Tầng"
        ]
      ],
      [
        "say",
        [
          "join",
          "Tầng ",
          [
            "var",
            "Tầng"
          ]
        ]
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
        -50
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
        "Lượt"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "push",
        0,
        "Lượt"
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Tầng",
    "Mốc",
    "Cứu2",
    "Cứu4",
    "i",
    "Kế",
    "Số",
    "Giờ"
  ],
  "lists": {
    "Lượt": [],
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
        3,
        2,
        3,
        2
      ],
      "kind": "condition",
      "wrong": [
        "set",
        "Tầng",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tầng": 5,
    "Mốc": 4,
    "Cứu2": 1,
    "Cứu4": 1,
    "Số": 2,
    "Giờ": 5,
    "Khóa": 1,
    "wear": 2,
    "x": 80,
    "y": -20,
    "startX": -40,
    "list": "1,2,2,3,4,4,5",
    "say": "Tầng 5"
  },
  "hint": "Về đầu hang:Đổi đặt tầng theo mốc thành đặt 0.",
  "positions": [
    [
      -40,
      -20
    ],
    [
      -150,
      35
    ],
    [
      150,
      65
    ],
    [
      -150,
      -115
    ],
    [
      120,
      -50
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    32,
    30,
    30,
    32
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
    "guide": "Bấm Thẻ số khi làm đúng, bấm Cầu thang khi làm sai, rồi bấm Bạn nhỏ. Đúng đúng sai đúng đúng sai đúng thì về tầng 5 và mỗi mốc cứu một lần. Năm lần đúng thì không dùng mốc cứu. Bấm Bạn nhỏ khi chưa chọn thì được nhắc.",
    "call": "Ghi số lần dùng từng mốc cứu",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Tầng": 5,
          "Mốc": 4,
          "Cứu2": 1,
          "Cứu4": 1,
          "Số": 2,
          "Giờ": 5,
          "Khóa": 1,
          "wear": 2,
          "x": 80,
          "y": -20,
          "startX": -40,
          "list": "1,2,2,3,4,4,5",
          "say": "Tầng 5"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Tầng": 5,
          "Mốc": 4,
          "Cứu2": 0,
          "Cứu4": 0,
          "Số": 0,
          "Giờ": 5,
          "Khóa": 1,
          "wear": 2,
          "x": 80,
          "y": -20,
          "startX": -40,
          "list": "1,2,3,4,5",
          "say": "Tầng 5"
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
          "Tầng": 0,
          "Mốc": 0,
          "Cứu2": 0,
          "Cứu4": 0,
          "Số": 0,
          "Giờ": 0,
          "Khóa": 0,
          "wear": 1,
          "x": -40,
          "y": -20,
          "startX": -40,
          "list": "",
          "say": "Chưa chọn"
        }
      }
    ]
  },
  "varPositions": {
    "Tầng": [
      6,
      6
    ],
    "Mốc": [
      125,
      6
    ],
    "Cứu2": [
      245,
      6
    ],
    "Cứu4": [
      6,
      34
    ],
    "Số": [
      125,
      34
    ],
    "Giờ": [
      245,
      34
    ]
  }
});
