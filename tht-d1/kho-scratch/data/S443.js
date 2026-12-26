makeLesson("S443", {
  "scripts": [
    [
      0,
      [
        "receive",
        "Ngày"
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
          "Mưa"
        ],
        [
          [
            "set",
            "Mưa",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Mưa"
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Mưa"
              ],
              1
            ],
            [
              [
                "add",
                "Nước",
                2
              ]
            ],
            [
              [
                "add",
                "Nắng",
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
                "Nước"
              ],
              0
            ],
            [
              [
                "add",
                "Nước",
                -1
              ],
              [
                "add",
                "Lớn",
                1
              ],
              [
                "push",
                [
                  "var",
                  "Nước"
                ],
                "Dãy"
              ]
            ],
            [
              [
                "add",
                "Thiếu",
                1
              ],
              [
                "push",
                0,
                "Dãy"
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
        "if",
        [
          ">",
          [
            "var",
            "Lớn"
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
        "if",
        [
          ">",
          [
            "var",
            "Nắng"
          ],
          0
        ],
        [
          [
            "set",
            "Số",
            [
              "var",
              "Nắng"
            ]
          ]
        ]
      ],
      [
        "send",
        "Chốt"
      ],
      [
        "say",
        [
          "join",
          "Lớn ",
          [
            "var",
            "Lớn"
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
        "Nước",
        0
      ],
      [
        "set",
        "Lớn",
        0
      ],
      [
        "set",
        "Thiếu",
        0
      ],
      [
        "set",
        "Nắng",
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
        "Dãy"
      ],
      [
        "wipe",
        "Mưa"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "go",
        -20,
        -30
      ],
      [
        "say",
        "Lập lịch"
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
            "Mưa"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa lập"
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
                "Ngày"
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
        "Mưa"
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
        "Mưa"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        100,
        50
      ]
    ],
    [
      1,
      [
        "receive",
        "Chốt"
      ],
      [
        "go",
        [
          "-",
          100,
          [
            "×",
            [
              "var",
              "Thiếu"
            ],
            20
          ]
        ],
        50
      ]
    ],
    [
      2,
      [
        "receive",
        "Chốt"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Thiếu"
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
        80,
        -40
      ]
    ],
    [
      4,
      [
        "receive",
        "Chốt"
      ],
      [
        "go",
        80,
        [
          "-",
          [
            "×",
            [
              "var",
              "Lớn"
            ],
            6
          ],
          20
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Nước",
    "Lớn",
    "Thiếu",
    "Nắng",
    "i",
    "Mưa",
    "Giờ",
    "Số"
  ],
  "lists": {
    "Dãy": [],
    "Mưa": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Mưa"
  ],
  "bugs": [
    {
      "path": [
        0,
        3,
        2,
        1,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Nước",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 1,
    "Nước": 0,
    "Lớn": 6,
    "Thiếu": 1,
    "Nắng": 4,
    "Giờ": 1,
    "Số": 4,
    "other": 80,
    "wear": 2,
    "list": "1,0,1,0,0,1,0",
    "say": "Lớn 6",
    "x": -20,
    "startX": -20
  },
  "hint": "Mưa chỉ một giọt:Đổi mưa từ hai giọt thành một.",
  "positions": [
    [
      -20,
      -30
    ],
    [
      100,
      50
    ],
    [
      -140,
      70
    ],
    [
      40,
      20
    ],
    [
      80,
      -40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    40,
    40
  ],
  "layers": [
    5,
    3,
    4,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Giọt nước cho ngày mưa, bấm Mặt Trời cho ngày nắng, rồi bấm Mầm cây. Mưa nắng mưa nắng nắng mưa nắng thì cây lớn 6 và thiếu 1. Ba ngày mưa thì không thiếu. Bấm Mầm cây khi chưa lập thì được nhắc.",
    "call": "Đồ thị cây lớn và số ngày thiếu nước",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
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
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Nước": 0,
          "Lớn": 6,
          "Thiếu": 1,
          "Nắng": 4,
          "Giờ": 1,
          "Số": 4,
          "other": 80,
          "wear": 2,
          "list": "1,0,1,0,0,1,0",
          "say": "Lớn 6",
          "x": -20,
          "startX": -20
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
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Nước": 3,
          "Lớn": 3,
          "Thiếu": 0,
          "Nắng": 0,
          "Giờ": 0,
          "Số": 0,
          "other": 100,
          "wear": 1,
          "list": "1,2,3",
          "say": "Lớn 3",
          "x": -20,
          "startX": -20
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
          "Nước": 0,
          "Lớn": 0,
          "Thiếu": 0,
          "Nắng": 0,
          "Giờ": 0,
          "Số": 0,
          "other": 100,
          "wear": 1,
          "list": "",
          "say": "Chưa lập",
          "x": -20,
          "startX": -20
        }
      }
    ]
  },
  "varPositions": {
    "Nước": [
      6,
      6
    ],
    "Lớn": [
      150,
      6
    ],
    "Thiếu": [
      295,
      6
    ],
    "Nắng": [
      6,
      34
    ],
    "Giờ": [
      150,
      34
    ],
    "Số": [
      295,
      34
    ]
  }
});
