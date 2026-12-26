makeLesson("S397", {
  "scripts": [
    [
      4,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "send",
            "Mới"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Mới"
      ],
      [
        "set",
        "Nước",
        12
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Hao",
        0
      ],
      [
        "set",
        "Hứng",
        0
      ],
      [
        "set",
        "Tràn",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn bình"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Đã"
      ],
      [
        "send",
        "Về"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        -120,
        0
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
        0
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
        120,
        0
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
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bình",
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
                  120
                ]
              ]
            ]
          ],
          [
            "if",
            [
              "not",
              [
                "contains",
                [
                  "var",
                  "Bình"
                ],
                "Đã"
              ]
            ],
            [
              [
                "set",
                "Bận",
                1
              ],
              [
                "together",
                "Chuyển"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Về"
      ],
      [
        "go",
        -100,
        95
      ]
    ],
    [
      2,
      [
        "receive",
        "Chuyển"
      ],
      [
        "glide",
        0.35,
        [
          "×",
          120,
          [
            "-",
            [
              "var",
              "Bình"
            ],
            2
          ]
        ],
        27
      ],
      [
        "set",
        "i",
        [
          "item",
          [
            "var",
            "Bình"
          ],
          "Sức"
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
          1
        ],
        [
          [
            "add",
            "Nước",
            -2
          ],
          [
            "add",
            "Hao",
            2
          ]
        ],
        [
          [
            "add",
            "Hao",
            [
              "var",
              "Nước"
            ]
          ],
          [
            "set",
            "Nước",
            0
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Nước"
          ],
          [
            "var",
            "i"
          ]
        ],
        [
          [
            "add",
            "Tràn",
            [
              "-",
              [
                "var",
                "Nước"
              ],
              [
                "var",
                "i"
              ]
            ]
          ],
          [
            "set",
            "Nước",
            [
              "var",
              "i"
            ]
          ]
        ]
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Nước"
          ],
          [
            "var",
            "i"
          ]
        ],
        [
          [
            "add",
            "Nước",
            1
          ],
          [
            "add",
            "Hứng",
            1
          ]
        ]
      ],
      [
        "push",
        [
          "var",
          "Bình"
        ],
        "Đã"
      ],
      [
        "add",
        "Lượt",
        1
      ],
      [
        "push",
        [
          "join",
          [
            "join",
            [
              "item",
              [
                "var",
                "Bình"
              ],
              "Tên"
            ],
            ": "
          ],
          [
            "var",
            "Nước"
          ]
        ],
        "Dãy"
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Lượt"
          ],
          3
        ],
        [
          [
            "set",
            "Báo",
            "Đến làng"
          ],
          [
            "send",
            "Tới"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Tới"
      ],
      [
        "say",
        [
          "join",
          "Làng nhận ",
          [
            "var",
            "Nước"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Nước",
    "Bình",
    "Lượt",
    "Hao",
    "Hứng",
    "Tràn",
    "Bận",
    "i",
    "Báo"
  ],
  "lists": {
    "Sức": [
      9,
      6,
      12
    ],
    "Tên": [
      "A",
      "B",
      "C"
    ],
    "Dãy": [],
    "Đã": []
  },
  "hiddenVars": [
    "Bận",
    "i",
    "Bình",
    "Báo"
  ],
  "bugs": [
    {
      "path": [
        6,
        4,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Nước",
        -1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Nước": 5,
    "Lượt": 3,
    "Hao": 6,
    "Hứng": 1,
    "Tràn": 2,
    "list": "A: 9,B: 6,C: 5",
    "Báo": "Đến làng",
    "say": "Làng nhận 5",
    "thirdX": 120,
    "thirdY": 27
  },
  "hint": "Bình khác:Đổi sức chứa B và tìm thứ tự cho nhiều nước nhất.",
  "positions": [
    [
      -170,
      -110
    ],
    [
      170,
      -135
    ],
    [
      -100,
      95
    ],
    [
      -120,
      0
    ],
    [
      0,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    28,
    45,
    85,
    35
  ],
  "layers": [
    3,
    2,
    5,
    1,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Có 12 đơn vị nước, ba bình A/B/C sức chứa 9/6/12. Bấm Mốc vàng đặt lại. Chọn từng bình chưa dùng để chuyển nước; mỗi chặng mất 2, hứng lại tối đa 1 nếu bình còn chỗ. Nếu vượt sức chứa thì nước tràn. Giọt lướt đến bình, ghi lượng còn sau mỗi chặng; đủ 3 bình báo đến làng. Không tính lại bình đã dùng.",
    "call": "Đo lượng tới làng sau chuỗi hồ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -120,
              0
            ],
            "name": "Bình"
          },
          {
            "delay": 0.6
          },
          {
            "point": [
              0,
              0
            ],
            "name": "Bình"
          },
          {
            "delay": 0.6
          },
          {
            "point": [
              120,
              0
            ],
            "name": "Bình"
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Nước": 5,
          "Lượt": 3,
          "Hao": 6,
          "Hứng": 1,
          "Tràn": 2,
          "list": "A: 9,B: 6,C: 5",
          "Báo": "Đến làng",
          "say": "Làng nhận 5",
          "thirdX": 120,
          "thirdY": 27
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              0
            ],
            "name": "Bình"
          },
          {
            "delay": 0.6
          },
          {
            "point": [
              120,
              0
            ],
            "name": "Bình"
          },
          {
            "delay": 0.6
          },
          {
            "point": [
              -120,
              0
            ],
            "name": "Bình"
          },
          {
            "delay": 0.6
          }
        ],
        "expect": {
          "Nước": 4,
          "Lượt": 3,
          "Hao": 6,
          "Hứng": 2,
          "Tràn": 4,
          "list": "B: 6,C: 5,A: 4",
          "thirdX": -120,
          "thirdY": 27
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              120,
              0
            ],
            "name": "Bình"
          },
          {
            "delay": 0.6
          },
          {
            "point": [
              120,
              0
            ],
            "name": "Bình"
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Nước": 11,
          "Lượt": 1,
          "Hao": 2,
          "Hứng": 1,
          "Tràn": 0,
          "list": "C: 11",
          "thirdX": 120,
          "thirdY": 27
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -120,
              0
            ],
            "name": "Bình"
          },
          {
            "delay": 0.6
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Nước": 12,
          "Lượt": 0,
          "Hao": 0,
          "Hứng": 0,
          "Tràn": 0,
          "list": "",
          "thirdX": -100,
          "thirdY": 95
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      325,
      5,
      142,
      125
    ]
  },
  "printCompact": true,
  "varPositions": {
    "Nước": [
      6,
      6
    ],
    "Lượt": [
      115,
      6
    ],
    "Hao": [
      225,
      6
    ],
    "Hứng": [
      6,
      34
    ],
    "Tràn": [
      115,
      34
    ]
  }
});
